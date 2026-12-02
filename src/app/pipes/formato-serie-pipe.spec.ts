
import { FormatoSeriePipe } from './formato-serie-pipe';

describe('FormatoSeriePipe', () => {

  const pipe = new FormatoSeriePipe();

  it('debe crear el pipe', () => {
    expect(pipe).toBeTruthy();
  });

  it('debe convertir la serie a mayusculas', () => {
    expect(pipe.transform('inv-028')).toBe('INV-028');
  });

  it('debe eliminar espacios innecesarios', () => {
    expect(pipe.transform('  inv-029  ')).toBe('INV-029');
  });

  it('debe aceptar una cadena vacia', () => {
    expect(pipe.transform('')).toBe('');
  });

});
