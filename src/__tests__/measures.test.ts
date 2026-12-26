import { Decimal } from 'decimal.js';
import { expectTypeOf } from 'expect-type';
import configureMeasurements, { Converter, Measure } from '..';
import allMeasures, {
  AllMeasures,
  AllMeasuresSystems,
  AllMeasuresUnits,
} from '../definitions/all';
import digital, { DigitalSystems, DigitalUnits } from '../definitions/digital';
import mass, { MassSystems, MassUnits } from '../definitions/mass';
import volume, { VolumeSystems, VolumeUnits } from '../definitions/volume';
import { decimal_cls } from './decimal_wrapper';

test('infers the units of each configured measure', () => {
  const convert = configureMeasurements({ volume, mass });
  expectTypeOf(convert()).toEqualTypeOf<
    Converter<
      'volume' | 'mass',
      VolumeSystems | MassSystems,
      VolumeUnits | MassUnits,
      number
    >
  >();
  expect(convert(2).from('kg').to('g')).toBe(2000);
  expect(convert(1).from('l').to('ml')).toBe(1000);
});

test('infers different systems with a custom number wrapper', () => {
  const convert = configureMeasurements({ mass, digital }, decimal_cls);
  expectTypeOf(convert()).toEqualTypeOf<
    Converter<
      'mass' | 'digital',
      MassSystems | DigitalSystems,
      MassUnits | DigitalUnits,
      Decimal
    >
  >();
  expect(convert(1).from('KiB').to('byte')).toEqual(new Decimal(1024));
});

test('infers stringified numeric keys from a named configuration', () => {
  interface Measures {
    7: typeof mass;
    volume: typeof volume;
  }
  const measures: Measures = { 7: mass, volume };
  const names = configureMeasurements(measures)().measures();
  expectTypeOf(names).toEqualTypeOf<('7' | 'volume')[]>();
  expect(names).toContain('7');
});

test('preserves units when forwarding a generic record', () => {
  const configure = <M extends string, S extends string, U extends string>(
    measures: Record<M, Measure<S, U>>
  ) => configureMeasurements(measures);
  const units = configure({ mass })().possibilities();
  expectTypeOf(units).toEqualTypeOf<MassUnits[]>();
});

test('checks the properties of inline measure definitions', () => {
  const box = { name: { singular: 'box', plural: 'boxes' }, to_anchor: 1 };
  const systems = { stock: { box } };
  const convert = configureMeasurements({ packages: { systems }, mass });
  expectTypeOf(convert().possibilities()).toEqualTypeOf<
    (MassUnits | 'box')[]
  >();

  // @ts-expect-error A misspelled anchors property must be rejected.
  configureMeasurements({ packages: { systems, anchros: {} } });
});

test('measures', () => {
  const convert = configureMeasurements<
    AllMeasures,
    AllMeasuresSystems,
    AllMeasuresUnits
  >(allMeasures);
  const actual = convert().measures(),
    expected = [
      'acceleration',
      'acidity',
      'angle',
      'apparentPower',
      'area',
      'charge',
      'current',
      'digital',
      'each',
      'energy',
      'force',
      'frequency',
      'illuminance',
      'length',
      'mass',
      'massFlowRate',
      'pace',
      'partsPer',
      'pieces',
      'power',
      'pressure',
      'reactiveEnergy',
      'reactivePower',
      'speed',
      'torque',
      'temperature',
      'time',
      'voltage',
      'volume',
      'volumeFlowRate',
      'electricalConductivity',
      'massConcentration',
    ];
  expect(actual.sort()).toEqual(expected.sort());
});
