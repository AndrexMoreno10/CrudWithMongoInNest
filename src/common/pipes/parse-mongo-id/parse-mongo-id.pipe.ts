import { ArgumentMetadata, Injectable, PipeTransform, BadRequestException } from '@nestjs/common';
import { isValidObjectId } from 'mongoose';

@Injectable()
export class ParseMongoIdPipe implements PipeTransform {

  //RECORDEMOS QUE LOS PIPES SON LOS QUE ME SIRVEN PARA TRANSFORMAAR LA DATA O VALIDARLA
  transform(value: any, metadata: ArgumentMetadata) {
    // console.log({ value, metadata });
    if (!isValidObjectId(value)) {
      throw new BadRequestException(`${value} is not valid MongoId`);
    }
    return value;
  }
}
