#!/usr/bin/env node
/* eslint-disable no-undef */
import {Class, ClassFactory, isClassFactory, logger, Package, __make_global__, _top, _QC_PACKAGES, _QC_CLASSES, global} from "../src/QCObjects";

describe("qcobjects", function () {
    logger.debugEnabled=true;
    logger.infoEnabled=true;
    logger.warnEnabled=true;
  
    it("Class Factory using Class Function, no parent class Spec",  () => {
        const MyClass = Class ("MyClass", class {}, {});


        expect(ClassFactory("MyClass")).toBe( MyClass );
        logger.debug("Class Factory using Class Function, no parent class Spec... OK");
    });

    it("Global Class Factory using Class Function, no parent class Spec", () => {
        const classFactory = Class ("MyClass", class {}, {});
        Package("com.qcobjects", [classFactory]);

        expect((global as any).MyClass).toBe( classFactory );
        logger.debug("Global Class Factory using Class Function, no parent class Spec... OK");
    });

    it("Class Factory inside a package, no parent class Spec",  () => {
        Package("com.qcobjects.tests",[
            Class("MyNewClass",class {},{
                propertyName1:"propertyValue1",
            })
        ]);

        const classFactory = ClassFactory("com.qcobjects.tests.MyNewClass");

        expect(ClassFactory("MyNewClass")).toBe( classFactory );
        logger.debug("Class Factory inside a package, no parent class Spec... OK");
    });

    it("isClassFactory returns true for a registered bare class name", () => {
        Class("ResolvableClass", class {}, {});

        expect(isClassFactory("ResolvableClass")).toBeTrue();
    });

    it("isClassFactory returns true for a registered package class", () => {
        Package("com.qcobjects.tests.resolution", [
            Class("PackagedResolvableClass", class {}, {})
        ]);

        expect(isClassFactory("com.qcobjects.tests.resolution.PackagedResolvableClass")).toBeTrue();
    });

    it("isClassFactory returns false for an unregistered class name", () => {
        expect(isClassFactory("UnregisteredClass")).toBeFalse();
        expect(isClassFactory("com.qcobjects.tests.missing.UnregisteredClass")).toBeFalse();
    });

    it("isClassFactory preserves the null and undefined input error contract", () => {
        expect(() => isClassFactory(null as unknown as string)).toThrowError("You need to pass a parameter {className}");
        expect(() => isClassFactory(undefined as unknown as string)).toThrowError("You need to pass a parameter {className}");
    });
    
  });
  