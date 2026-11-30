import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ue } from './ue.entity';
import { ueDTO } from '../dto/ue.dto';
import { parcours } from '../parcours/parcours.entity';
import { avoirlieu } from '../avoirlieu/avoirlieu.entity';
import { semestre } from '../semestre/semestre.entity';

@Injectable()
export class UeService {

    constructor(
        @InjectRepository(ue)
        private readonly ueRepository: Repository<ue>,

        @InjectRepository(parcours)
        private readonly parcoursRepository : Repository<parcours>,

        @InjectRepository(avoirlieu)
        private readonly avoirlieuRepository : Repository<avoirlieu>,

        @InjectRepository(semestre)
        private readonly semestreRepository : Repository<semestre>,
    ){}

async obtenirProchainUE(){
    const dernierUe = await  this.ueRepository.findOne({
    where: {},
        order:{
            idue: 'DESC',
        }
    })

    let prochainNum = 1;

    if(dernierUe){
        const numeroActu = Number(
            dernierUe.numue.replace('UE',''),
        );
        prochainNum = numeroActu + 1;
    }

   const prochainCodeUE =
  `UE${('000' + prochainNum).slice(-3)}`;

  return{ numue: prochainCodeUE};
}

async enregistrerUe(data: ueDTO) {

  if (
    !data.numue ||
    !data.intituleue ||
    !data.typeue ||
    !data.idparcours ||
    !data.idsemestre
  ) {
    throw new BadRequestException(
      'Tous les champs obligatoires doivent être renseignés'
    );
  }

  return await this.ueRepository.manager.transaction(
    async (manager) => {

      // Vérifier le parcours
      const parcoursAssocie = await manager.findOne(parcours, {
        where: {
          idparcours: Number(data.idparcours)
        }
      });

      if (!parcoursAssocie) {
        throw new BadRequestException('Parcours introuvable');
      }

      // Créer l'UE
      const nouvelleUe = manager.create(ue, {
        numue: data.numue,
        intituleue: data.intituleue,
        typeue: data.typeue,
        credit: data.credit,
        parcours: parcoursAssocie
      });

      const UeEnregistrer = await manager.save(ue, nouvelleUe);

      // Associer l'UE au semestre
      const Uesemestre = manager.create(avoirlieu, {
        ue: { idue: UeEnregistrer.idue },
        semestre: { idsemestre: Number(data.idsemestre) }
      });

      await manager.save(avoirlieu, Uesemestre);

      return UeEnregistrer;
    }
  );
}

async obtenirListeUe() {
  return await this.ueRepository.find({
    relations: {
      parcours: true,
      avoirlieu: {
        semestre: {
          niveau: true,
        }
      }
    },
    order: {
      idue: 'ASC'
    }
  });
}

async modifierUE(donnee: ueDTO) {

  const ueExist = await this.ueRepository.findOne({
    where: {
      idue: donnee.idue
    }
  });

  if (!ueExist) {
    throw new NotFoundException('UE introuvable');
  }

  // Modifier les informations de l'UE
  ueExist.numue = donnee.numue;
  ueExist.intituleue = donnee.intituleue;
  ueExist.typeue = donnee.typeue;
  ueExist.credit = donnee.credit;

  // Rechercher le parcours
  const parcoursExist = await this.parcoursRepository.findOne({
    where: {
      idparcours: donnee.idparcours
    }
  });

  if (!parcoursExist) {
    throw new NotFoundException('Parcours introuvable');
  }

  ueExist.parcours = parcoursExist;

  // Rechercher le semestre demandé
  const semestreExist = await this.semestreRepository.findOne({
    where: {
      idsemestre: donnee.idsemestre
    }
  });

  if (!semestreExist) {
    throw new NotFoundException('Semestre invalide');
  }

  // Rechercher l'association de cette UE avec son semestre
  const association = await this.avoirlieuRepository.findOne({
    where: {
      ue: {
        idue: donnee.idue
      }
    },
    relations: {
      ue: true,
      semestre: true
    }
  });

  if (!association) {
    throw new NotFoundException('Association UE-semestre introuvable');
  }

  // Modifier le semestre associé
  association.semestre = semestreExist;

  await this.avoirlieuRepository.save(association);

  // Enregistrer les modifications de l'UE
  return await this.ueRepository.save(ueExist);
}

async supprimerUe(id: number) {

  const ueExist = await this.ueRepository.findOne({
    where: {
      idue: id
    }
  });

  if (!ueExist) {
    throw new NotFoundException('UE introuvable');
  }

  // Rechercher l'association de cette UE
  const association = await this.avoirlieuRepository.findOne({
    where: {
      ue: {
        idue: id
      }
    },
    relations: {
      ue: true,
      semestre: true
    }
  });

  // Supprimer l'association si elle existe
  if (association) {
    await this.avoirlieuRepository.remove(association);
  }

  // Supprimer l'UE
  await this.ueRepository.remove(ueExist);

  return {
    message: 'UE supprimée avec succès'
  };
}
}