import { Measure, Unit } from './../index.js';

export type DataTransferRateUnits =
  | DataTransferRateBitUnits
  | DataTransferRateByteUnits
  | DataTransferRateIECBitUnits
  | DataTransferRateIECByteUnits;

export type DataTransferRateSystems = 'bit' | 'byte' | 'IECBit' | 'IECByte';

export type DataTransferRateBitUnits =
  'bps' | 'kbps' | 'Mbps' | 'Gbps' | 'Tbps';
export type DataTransferRateByteUnits =
  'Bps' | 'kBps' | 'MBps' | 'GBps' | 'TBps';
export type DataTransferRateIECBitUnits = 'Kibps' | 'Mibps' | 'Gibps' | 'Tibps';
export type DataTransferRateIECByteUnits =
  'KiBps' | 'MiBps' | 'GiBps' | 'TiBps';

const bit: Record<DataTransferRateBitUnits, Unit> = {
  bps: {
    name: {
      singular: 'Bit per second',
      plural: 'Bits per second',
    },
    to_anchor: 1,
  },
  kbps: {
    name: {
      singular: 'Kilobit per second',
      plural: 'Kilobits per second',
    },
    to_anchor: 1e3,
  },
  Mbps: {
    name: {
      singular: 'Megabit per second',
      plural: 'Megabits per second',
    },
    to_anchor: 1e6,
  },
  Gbps: {
    name: {
      singular: 'Gigabit per second',
      plural: 'Gigabits per second',
    },
    to_anchor: 1e9,
  },
  Tbps: {
    name: {
      singular: 'Terabit per second',
      plural: 'Terabits per second',
    },
    to_anchor: 1e12,
  },
};

const byte: Record<DataTransferRateByteUnits, Unit> = {
  Bps: {
    name: {
      singular: 'Byte per second',
      plural: 'Bytes per second',
    },
    to_anchor: 1,
  },
  kBps: {
    name: {
      singular: 'Kilobyte per second',
      plural: 'Kilobytes per second',
    },
    to_anchor: 1e3,
  },
  MBps: {
    name: {
      singular: 'Megabyte per second',
      plural: 'Megabytes per second',
    },
    to_anchor: 1e6,
  },
  GBps: {
    name: {
      singular: 'Gigabyte per second',
      plural: 'Gigabytes per second',
    },
    to_anchor: 1e9,
  },
  TBps: {
    name: {
      singular: 'Terabyte per second',
      plural: 'Terabytes per second',
    },
    to_anchor: 1e12,
  },
};

const IECBit: Record<DataTransferRateIECBitUnits, Unit> = {
  Kibps: {
    name: {
      singular: 'Kibibit per second',
      plural: 'Kibibits per second',
    },
    to_anchor: 1,
  },
  Mibps: {
    name: {
      singular: 'Mebibit per second',
      plural: 'Mebibits per second',
    },
    to_anchor: 1024,
  },
  Gibps: {
    name: {
      singular: 'Gibibit per second',
      plural: 'Gibibits per second',
    },
    to_anchor: 1.048576e6,
  },
  Tibps: {
    name: {
      singular: 'Tebibit per second',
      plural: 'Tebibits per second',
    },
    to_anchor: 1.073741824e9,
  },
};

const IECByte: Record<DataTransferRateIECByteUnits, Unit> = {
  KiBps: {
    name: {
      singular: 'Kibibyte per second',
      plural: 'Kibibytes per second',
    },
    to_anchor: 1,
  },
  MiBps: {
    name: {
      singular: 'Mebibyte per second',
      plural: 'Mebibytes per second',
    },
    to_anchor: 1024,
  },
  GiBps: {
    name: {
      singular: 'Gibibyte per second',
      plural: 'Gibibytes per second',
    },
    to_anchor: 1.048576e6,
  },
  TiBps: {
    name: {
      singular: 'Tebibyte per second',
      plural: 'Tebibytes per second',
    },
    to_anchor: 1.073741824e9,
  },
};

const measure: Measure<DataTransferRateSystems, DataTransferRateUnits> = {
  systems: {
    bit,
    byte,
    IECBit,
    IECByte,
  },
  anchors: {
    bit: {
      byte: {
        ratio: 1.25e-1,
      },
      IECBit: {
        ratio: 9.765625e-4,
      },
      IECByte: {
        ratio: 1.220703125e-4,
      },
    },
    byte: {
      bit: {
        ratio: 8,
      },
      IECBit: {
        ratio: 7.8125e-3,
      },
      IECByte: {
        ratio: 9.765625e-4,
      },
    },
    IECBit: {
      bit: {
        ratio: 1024,
      },
      byte: {
        ratio: 1.28e2,
      },
      IECByte: {
        ratio: 1.25e-1,
      },
    },
    IECByte: {
      bit: {
        ratio: 8.192e3,
      },
      byte: {
        ratio: 1024,
      },
      IECBit: {
        ratio: 8,
      },
    },
  },
};

export default measure;
