import configureMeasurements from '../..';
import dataTransferRate, {
  DataTransferRateSystems,
  DataTransferRateUnits,
} from '../dataTransferRate';
import digital, { DigitalSystems, DigitalUnits } from '../digital';

const convert = configureMeasurements<
  'dataTransferRate',
  DataTransferRateSystems,
  DataTransferRateUnits
>({ dataTransferRate });

test('decimal bit and byte rates', () => {
  expect(convert(8).from('bps').to('Bps')).toBe(1);
  expect(convert(1).from('Bps').to('bps')).toBe(8);
  expect(convert(1000).from('bps').to('kbps')).toBe(1);
  expect(convert(1).from('Mbps').to('kbps')).toBe(1000);
  expect(convert(8).from('Mbps').to('MBps')).toBe(1);
  expect(convert(1).from('Gbps').to('MBps')).toBe(125);
  expect(convert(1).from('Tbps').to('Gbps')).toBe(1000);
});

test('binary bit and byte rates', () => {
  expect(convert(1).from('Kibps').to('bps')).toBe(1024);
  expect(convert(1).from('KiBps').to('Bps')).toBe(1024);
  expect(convert(1).from('MiBps').to('Mbps')).toBeCloseTo(8.388608);
  expect(convert(1).from('Gibps').to('Mibps')).toBe(1024);
  expect(convert(1).from('Tibps').to('Gibps')).toBe(1024);
  expect(convert(1).from('TiBps').to('Gibps')).toBe(8192);
});

test('zero and fractional values', () => {
  expect(convert(0).from('Mbps').to('Bps')).toBe(0);
  expect(convert(2.5).from('MBps').to('Mbps')).toBe(20);
});

test('digital quantities and transfer rates are incompatible', () => {
  const convertBoth = configureMeasurements<
    'dataTransferRate' | 'digital',
    DataTransferRateSystems | DigitalSystems,
    DataTransferRateUnits | DigitalUnits
  >({ dataTransferRate, digital });
  expect(() => convertBoth(1).from('bit').to('bps')).toThrow(/incompatible/i);
});

test('transfer rate possibilities', () => {
  expect(convert().possibilities('dataTransferRate').sort()).toEqual(
    [
      'bps',
      'kbps',
      'Mbps',
      'Gbps',
      'Tbps',
      'Bps',
      'kBps',
      'MBps',
      'GBps',
      'TBps',
      'Kibps',
      'Mibps',
      'Gibps',
      'Tibps',
      'KiBps',
      'MiBps',
      'GiBps',
      'TiBps',
    ].sort()
  );
});
