import { GraphQLScalarType, GraphQLError, Kind } from 'graphql';
function validate(value:unknown):string { if(typeof value!=='string'||!value.includes('@')) throw new GraphQLError('Invalid email: must contain @'); return value; }
export class EmailScalar extends GraphQLScalarType { constructor(){super({name:'Email',serialize:validate,parseValue:validate,parseLiteral:ast=>{if(ast.kind!==Kind.STRING) throw new GraphQLError('Email must be a string'); return validate(ast.value);}});} }
export const emailScalar=new EmailScalar();
