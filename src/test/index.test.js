import { describe, expect, it, test } from "vitest"




const suma = (a,b) => {

  if(!a && !b) return 'no se recibieron numeros para sumar'
  if(typeof a != "number" && typeof b != "number") return 'no se recibieron numeros para sumar'
  return a + b 
}


describe("funcion suma", () => {


      it("debe recibir dos numeros", () => {
          expect(suma()).toBe('no se recibieron numeros para sumar')
          expect(suma(null, null)).toBe('no se recibieron numeros para sumar')
          expect(suma([], null)).toBe('no se recibieron numeros para sumar')
          expect(suma({}, [])).toBe('no se recibieron numeros para sumar')
      })

      it("debe sumar dos numeros", () => {

        expect( suma(1,1) ).toBe(2)

      })


})


describe("funcion inventario", () => {
    it("debe validar que haya stock", () => {
        expect( inventario(4567) ).not.toBeLessThan(0)
    })
})