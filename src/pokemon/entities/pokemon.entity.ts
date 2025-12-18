import { Document } from "mongoose";
import { Schema, SchemaFactory, Prop } from "@nestjs/mongoose";
@Schema()
export class Pokemon extends Document {

    // id: string
    //property
    @Prop({
        unique: true,
        index: true,
    })
    name: string;

    @Prop({
        unique: true,
        index: true,
    })
    numero: number;

}
export const PokemonSchema = SchemaFactory.createForClass(Pokemon);
