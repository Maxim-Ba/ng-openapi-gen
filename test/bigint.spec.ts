import { InterfaceDeclaration,  TypescriptParser } from 'typescript-parser';
import { NgOpenApiGen } from '../lib/ng-openapi-gen';
import options from './bigint.config.json';
import bigintSpec from './bigint.json';

describe('BigInt type generation tests', () => {
  it('should generate bigint for int64 when defineBigInt is true', () => {
    const customOptions = {
      ...options,
      defineBigInt: true
    };

    const gen = new NgOpenApiGen(bigintSpec as any, customOptions);
    gen.generate();

    const testModel = gen.models.get('TestModel');
    const ts = gen.templates.apply('model', testModel);
    const parser = new TypescriptParser();

    return parser.parseSource(ts).then(ast => {
      expect(ast.declarations.length).toBe(1);
      expect(ast.declarations[0]).toEqual(expect.any(InterfaceDeclaration));
      const decl = ast.declarations[0] as InterfaceDeclaration;

      // Check int64 field
      const int64Field = decl.properties.find(p => p.name === 'int64Field');
      if (!int64Field) {
        throw new Error(
          'int64Field property not found in the model'
        );
      }
      expect(int64Field).toBeDefined();
      expect(int64Field.type).toBe('bigint');

      // Check int32 field (should remain number)
      const int32Field = decl.properties.find(p => p.name === 'int32Field');
      if (!int32Field) {
        throw new Error(
          'int32Field property not found in the model'
        );
      }
      expect(int32Field).toBeDefined();
      expect(int32Field.type).toBe('number');

      // Check integer field without format (should remain number)
      const integerField = decl.properties.find(p => p.name === 'integerField');
      if (!integerField) {
        throw new Error('integerField property not found in the model');
      }
      expect(integerField).toBeDefined();
      expect(integerField.type).toBe('number');

      // Check string field (should remain string)
      const stringField = decl.properties.find(p => p.name === 'stringField');
      if (!stringField) {
        throw new Error(
          'stringField property not found in the model'
        );
      }
      expect(stringField).toBeDefined();
      expect(stringField.type).toBe('string');

      // Check nested object properties
      const nestedObject = decl.properties.find(p => p.name === 'nestedObject');
      expect(nestedObject).toBeDefined();
      // For nested objects, we need to check the generated type text
      expect(ts).toContain('\'nestedInt64\'?: bigint;');
      expect(ts).toContain('\'nestedInt32\'?: number;');
    });
  });

  it('should generate number for int64 when defineBigInt is false', () => {
    const customOptions = {
      ...options,
      defineBigInt: false
    };

    const gen = new NgOpenApiGen(bigintSpec as any, customOptions);
    gen.generate();

    const testModel = gen.models.get('TestModel');
    const ts = gen.templates.apply('model', testModel);
    const parser = new TypescriptParser();

    return parser.parseSource(ts).then(ast => {
      expect(ast.declarations.length).toBe(1);
      expect(ast.declarations[0]).toEqual(expect.any(InterfaceDeclaration));
      const decl = ast.declarations[0] as InterfaceDeclaration;

      // Check int64 field (should be number when defineBigInt is false)
      const int64Field = decl.properties.find(p => p.name === 'int64Field');
      if (!int64Field) {
        throw new Error(
          'int64Field property not found in the model'
        );
      }
      expect(int64Field).toBeDefined();
      expect(int64Field.type).toBe('number');

      // Check int32 field (should remain number)
      const int32Field = decl.properties.find(p => p.name === 'int32Field');
      if  (!int32Field) {
        throw new Error(
          'int32Field property not found in the model'
        );
      }
      expect(int32Field).toBeDefined();
      expect(int32Field.type).toBe('number');
    });
  });

  it('should generate number for int64 when defineBigInt is undefined', () => {
    const customOptions = { ...options };
    if ('defineBigInt' in customOptions) {

      delete customOptions.defineBigInt;
    }

    const gen = new NgOpenApiGen(bigintSpec as any, customOptions);
    gen.generate();

    const testModel = gen.models.get('TestModel');
    const ts = gen.templates.apply('model', testModel);
    const parser = new TypescriptParser();

    return parser.parseSource(ts).then(ast => {
      expect(ast.declarations.length).toBe(1);
      expect(ast.declarations[0]).toEqual(expect.any(InterfaceDeclaration));
      const decl = ast.declarations[0] as InterfaceDeclaration;

      // Check int64 field (should be number when defineBigInt is undefined)
      const int64Field = decl.properties.find(p => p.name === 'int64Field');
      if (!int64Field) {
        throw new Error(
          'int64Field property not found in the model'
        );
      }
      expect(int64Field).toBeDefined();
      expect(int64Field.type).toBe('number');
    });
  });

  it('should handle arrays correctly with defineBigInt', () => {
    const customOptions = {
      ...options,
      defineBigInt: true
    };

    const gen = new NgOpenApiGen(bigintSpec as any, customOptions);
    gen.generate();

    const arrayModel = gen.models.get('ArrayModel');
    const ts = gen.templates.apply('model', arrayModel);
    const parser = new TypescriptParser();

    return parser.parseSource(ts).then(ast => {
      expect(ast.declarations.length).toBe(1);
      expect(ast.declarations[0]).toEqual(expect.any(InterfaceDeclaration));
      const decl = ast.declarations[0] as InterfaceDeclaration;

      // Check int64 array
      const int64Array = decl.properties.find(p => p.name === 'int64Array');
      if (!int64Array) {
        throw new Error(
          'int64Array property not found in the model'
        );
      }
      expect(int64Array).toBeDefined();
      expect(int64Array.type).toBe('Array<bigint>');

      // Check int32 array (should remain number)
      const int32Array = decl.properties.find(p => p.name === 'int32Array');
      if (!int32Array) {
          throw new Error(
          'int32Array property not found in the model'
        );
      }
      expect(int32Array).toBeDefined();
      expect(int32Array.type).toBe('Array<number>');
    });
  });
});
