export type DeviceType = "phone" | "tablet" | "watch";

export interface DeviceItem {
  id: string;
  brand: string; // e.g. "Apple"
  family: string; // e.g. "iPhone"
  model: string; // e.g. "15 Pro Max"
  year: number;
  type: DeviceType;
  esim: boolean; // whether eSIM supported
  note?: string; // <-- optional
}

// Utility to create ids that are stable and readable
const id = (brand: string, family: string, model: string) =>
  `${brand.toLowerCase()}-${family.toLowerCase().replace(/\s+/g, "-")}-${model
    .toLowerCase()
    .replace(/\s+/g, "-")}`;

export const DEVICES: DeviceItem[] = [
  // Apple iPhone (sample, extendable)
  // iPhone 17
  { 
    id: id("Apple", "iPhone", "17 Pro Max"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "17 Pro Max", 
    year: 2025, 
    type: "phone", 
    esim: true 
  },
  { 
    id: id("Apple", "iPhone", "17 Pro"),
    brand: "Apple", 
    family: "iPhone", 
    model: "17 Pro", 
    year: 2025, 
    type: "phone", 
    esim: true 
  },
  { 
    id: id("Apple", "iPhone", "Air"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "Air", 
    year: 2025, 
    type: "phone", 
    esim: true 
  },
  { 
    id: id("Apple", "iPhone", "17"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "17", 
    year: 2025, 
    type: "phone", 
    esim: true 
  },
  // iPhone 16
  { 
    id: id("Apple", "iPhone", "16 Pro Max"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "16 Pro Max", 
    year: 2024, 
    type: "phone", 
    esim: true 
  },
  { 
    id: id("Apple", "iPhone", "16 Pro"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "16 Pro", 
    year: 2024, 
    type: "phone", 
    esim: true 
  },
  { 
    id: id("Apple", "iPhone", "16 Plus"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "16 Plus", 
    year: 2024, 
    type: "phone", 
    esim: true 
  },
  { 
    id: id("Apple", "iPhone", "16"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "16", 
    year: 2024, 
    type: "phone", 
    esim: true 
  },
  // iPhone 15
  { 
    id: id("Apple", "iPhone", "15 Pro Max"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "15 Pro Max", 
    year: 2023, 
    type: "phone", 
    esim: true 
  },
  { 
    id: id("Apple", "iPhone", "15 Pro"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "15 Pro", 
    year: 2023, 
    type: "phone", 
    esim: true 
  },
  { 
    id: id("Apple", "iPhone", "15 Plus"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "15 Plus", 
    year: 2023, 
    type: "phone", 
    esim: true 
  },
  { 
    id: id("Apple", "iPhone", "15"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "15", 
    year: 2023, 
    type: "phone", 
    esim: true 
  },
  // iPhone 14
  { 
    id: id("Apple", "iPhone", "14 Pro Max"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "14 Pro Max", 
    year: 2022, 
    type: "phone", 
    esim: true 
  },
  { 
    id: id("Apple", "iPhone", "14 Pro"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "14 Pro", 
    year: 2022, 
    type: "phone", 
    esim: true 
  },
  { 
    id: id("Apple", "iPhone", "14 Plus"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "14 Plus", 
    year: 2022, 
    type: "phone", 
    esim: true 
  },
  { 
    id: id("Apple", "iPhone", "14"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "14", 
    year: 2022, 
    type: "phone", 
    esim: true 
  },
  // iPhone 13
  { 
    id: id("Apple", "iPhone", "13 Pro Max"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "13 Pro Max", 
    year: 2021, 
    type: "phone", 
    esim: true 
  },
  { 
    id: id("Apple", "iPhone", "13 Pro"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "13 Pro", 
    year: 2021, 
    type: "phone", 
    esim: true 
  },
  { 
    id: id("Apple", "iPhone", "13"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "13", 
    year: 2021, 
    type: "phone", 
    esim: true 
  },
  { 
    id: id("Apple", "iPhone", "13 mini"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "13 mini", 
    year: 2021, 
    type: "phone", 
    esim: true 
  },
  // iPhone 12
  { 
    id: id("Apple", "iPhone", "12 Pro Max"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "12 Pro Max", 
    year: 2020, 
    type: "phone", 
    esim: true 
  },
  { 
    id: id("Apple", "iPhone", "12 Pro"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "12 Pro", 
    year: 2020, 
    type: "phone", 
    esim: true 
  },
  { 
    id: id("Apple", "iPhone", "12"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "12", 
    year: 2020, 
    type: "phone", 
    esim: true 
  },
  { 
    id: id("Apple", "iPhone", "12 mini"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "12 mini", 
    year: 2020, 
    type: "phone", 
    esim: true 
  },
  // iPhone 11
  { 
    id: id("Apple", "iPhone", "11 Pro Max"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "11 Pro Max", 
    year: 2019, 
    type: "phone", 
    esim: true 
  },
  { 
    id: id("Apple", "iPhone", "11 Pro"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "11 Pro", 
    year: 2019, 
    type: "phone", 
    esim: true
  },
  { 
    id: id("Apple", "iPhone", "11"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "11", 
    year: 2019, 
    type: "phone", 
    esim: true
  },
  // iPhone XS
  { 
    id: id("Apple", "iPhone", "XS Max"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "XS Max", 
    year: 2018, 
    type: "phone", 
    esim: true 
  },
  { 
    id: id("Apple", "iPhone", "XS"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "XS", 
    year: 2018, 
    type: "phone", 
    esim: true
  },
  { 
    id: id("Apple", "iPhone", "XR"), 
    brand: "Apple", 
    family: "iPhone", 
    model: "XR", 
    year: 2018, 
    type: "phone", 
    esim: true
  },

  // Samsung Galaxy
  // Galaxy S25 Series (2025)
  { 
    id: id("Samsung","Galaxy","S25 Ultra"), 
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S25 Ultra", 
    year:2025, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","S25+"),     
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S25+",     
    year:2025, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","S25"),      
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S25",      
    year:2025, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","S25 FE"),   
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S25 FE",   
    year:2025, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","S25 Edge"), 
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S25 Edge", 
    year:2025, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","S25 Slim"), 
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S25 Slim", 
    year:2025, 
    type:"phone", 
    esim:true 
  },
// Galaxy S24 Series (2024)
  { 
    id: id("Samsung","Galaxy","S24 Ultra"), 
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S24 Ultra", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","S24+"),     
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S24+",     
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","S24"),      
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S24",      
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","S24 FE"),   
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S24 FE",   
    year:2024, 
    type:"phone", 
    esim:true 
  },

  // Galaxy S23 Series (2023)
  { 
    id: id("Samsung","Galaxy","S23 Ultra"), 
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S23 Ultra", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","S23+"),      
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S23+",      
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","S23"),       
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S23",       
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","S23 FE"),    
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S23 FE",    
    year:2023, 
    type:"phone", 
    esim: true, 
    note: "eSIM supported; regional/carrier differences apply" 
  },

  // Galaxy S22 Series (2022)
  { 
    id: id("Samsung","Galaxy","S22 Ultra"), 
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S22 Ultra", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","S22+"),      
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S22+",      
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","S22"),       
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S22",       
    year:2022, 
    type:"phone", 
    esim:true 
  },

  // Galaxy S21 Series (2021)
  { 
    id: id("Samsung","Galaxy","S21+ Ultra 5G"), 
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S21+ Ultra 5G", 
    year:2021, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","S21+ 5G"),      
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S21+ 5G",      
    year:2021, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","S21"),          
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S21",          
    year:2021, 
    type:"phone", 
    esim:true 
  },

  // Galaxy S20 Series (2020)
  { 
    id: id("Samsung","Galaxy","S20 Ultra 5G"), 
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S20 Ultra 5G", 
    year:2020, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","S20 Ultra"),    
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S20 Ultra",    
    year:2020, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","S20+ 5G"),      
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S20+ 5G",      
    year:2020, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","S20+"),         
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S20+",         
    year:2020, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","S20"),          
    brand:"Samsung", 
    family:"Galaxy", 
    model:"S20",          
    year:2020, 
    type:"phone", 
    esim:true 
  },

  // Galaxy Z Fold Series
  { 
    id: id("Samsung","Galaxy","Z Fold7"),   
    brand:"Samsung", 
    family:"Galaxy", 
    model:"Z Fold7",   
    year:2025, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","Z Fold6"),   
    brand:"Samsung", 
    family:"Galaxy", 
    model:"Z Fold6",   
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","Z Fold5"),   
    brand:"Samsung", 
    family:"Galaxy", 
    model:"Z Fold5",   
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","Z Fold5 5G"),
    brand:"Samsung", 
    family:"Galaxy", 
    model:"Z Fold5 5G",
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","Z Fold4"),   
    brand:"Samsung", 
    family:"Galaxy", 
    model:"Z Fold4",   
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","Z Fold3"),   
    brand:"Samsung", 
    family:"Galaxy", 
    model:"Z Fold3",   
    year:2021, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","Z Fold3 5G"),
    brand:"Samsung", 
    family:"Galaxy", 
    model:"Z Fold3 5G",
    year:2021, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","Z Fold2 5G"),
    brand:"Samsung", 
    family:"Galaxy", 
    model:"Z Fold2 5G",
    year:2020, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","Fold"),      
    brand:"Samsung", 
    family:"Galaxy", 
    model:"Fold",      
    year:2019, 
    type:"phone", 
    esim:true 
  },

  // Galaxy Z Flip Series
  { 
    id: id("Samsung","Galaxy","Z Flip7"),    
    brand:"Samsung", 
    family:"Galaxy", 
    model:"Z Flip7",    
    year:2025, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","Z Flip7 FE"), 
    brand:"Samsung", 
    family:"Galaxy", 
    model:"Z Flip7 FE", 
    year:2025, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","Z Flip6"),    
    brand:"Samsung", 
    family:"Galaxy", 
    model:"Z Flip6",    
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","Z Flip5"),    
    brand:"Samsung", 
    family:"Galaxy", 
    model:"Z Flip5",    
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","Z Flip5 5G"), 
    brand:"Samsung", 
    family:"Galaxy", 
    model:"Z Flip5 5G", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","Z Flip4"),    
    brand:"Samsung", 
    family:"Galaxy", 
    model:"Z Flip4",    
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","Z Flip3 5G"), 
    brand:"Samsung", 
    family:"Galaxy", 
    model:"Z Flip3 5G", 
    year:2021, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","Z Flip"),     
    brand:"Samsung", 
    family:"Galaxy", 
    model:"Z Flip",     
    year:2020, 
    type:"phone", 
    esim:true 
  },

  // Galaxy A Series
  { 
    id: id("Samsung","Galaxy","A56"),    
    brand:"Samsung", 
    family:"Galaxy", 
    model:"A56",    
    year:2025, 
    type:"phone", 
    esim: true, 
    note: "eSIM supported (region variants: check Samsung list)" 
  },
  { 
    id: id("Samsung","Galaxy","A55 5G"), 
    brand:"Samsung", 
    family:"Galaxy", 
    model:"A55 5G", 
    year:2024, 
    type:"phone", 
    esim: true, 
    note: "eSIM supported (region variants: check Samsung list)" 
  },
  { 
    id: id("Samsung","Galaxy","A54 5G"), 
    brand:"Samsung", 
    family:"Galaxy", 
    model:"A54 5G", 
    year:2023, 
    type:"phone", 
    esim: true, 
    note: "eSIM supported in specific regions; confirm by Settings → SIM manager" 
  },
  { 
    id: id("Samsung","Galaxy","A54"),    
    brand:"Samsung", 
    family:"Galaxy", 
    model:"A54",    
    year:2023, 
    type:"phone", 
    esim: true, 
    note: "eSIM supported in specific regions (EU/NA/Korea/Japan); check SIM manager" 
  },
  { 
    id: id("Samsung","Galaxy","A36"),    
    brand:"Samsung", 
    family:"Galaxy", 
    model:"A36",    
    year:2025, 
    type:"phone", 
    esim: true, 
    note: "eSIM supported (region variants)" 
  },
  { 
    id: id("Samsung","Galaxy","A35 5G"), 
    brand:"Samsung", 
    family:"Galaxy", 
    model:"A35 5G", 
    year:2024, 
    type:"phone", 
    esim: true, 
    note: "eSIM supported (region variants)" 
  },
  { 
    id: id("Samsung","Galaxy","A23 5G"), 
    brand:"Samsung", 
    family:"Galaxy", 
    model:"A23 5G", 
    year:2022, 
    type:"phone", 
    esim: true, 
    note: "eSIM supported; confirm by region and carrier" 
  },

  // Galaxy XCover Series
  { 
    id: id("Samsung","Galaxy","XCover7 Pro"), 
    brand:"Samsung", 
    family:"Galaxy", 
    model:"XCover7 Pro", 
    year:2025, 
    type:"phone", 
    esim: true, 
    note: "eSIM supported", 
  },

  // Galaxy Note Series
  { 
    id: id("Samsung","Galaxy","Note 20 Ultra 5G"), 
    brand:"Samsung", 
    family:"Galaxy", 
    model:"Note 20 Ultra 5G", 
    year:2020, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy","Note 20"),          
    brand:"Samsung", 
    family:"Galaxy", 
    model:"Note 20",          
    year:2020, 
    type:"phone", 
    esim:true 
  },

  // Google Pixel
  // Pixel 2 Series (2017)
  { 
    id: id("Google","Pixel","2"), 
    brand:"Google", 
    family:"Pixel", 
    model:"2", 
    year:2017, 
    type:"phone", 
    esim:true, 
    note:"Only phones bought with Google Fi service support eSIM" 
  },
  { 
    id: id("Google","Pixel","2 XL"), 
    brand:"Google", 
    family:"Pixel", 
    model:"2 XL", 
    year:2017, 
    type:"phone", 
    esim:true, 
    note:"Only phones bought with Google Fi service support eSIM" 
  },

  // Pixel 3 Series (2018)
  { 
    id: id("Google","Pixel","3"), 
    brand:"Google", 
    family:"Pixel", 
    model:"3", 
    year:2018, 
    type:"phone", 
    esim:true, 
    note:"Excludes units from Australia, Taiwan, Japan; some US/Canada carriers (except Sprint & Google Fi) may not support eSIM" 
  },
  { 
    id: id("Google","Pixel","3 XL"), 
    brand:"Google", 
    family:"Pixel", 
    model:"3 XL", 
    year:2018, 
    type:"phone", 
    esim:true, 
    note:"Same restrictions as Pixel 3" 
  },

  // Pixel 3a Series (2019)
  { 
    id: id("Google","Pixel","3a"), 
    brand:"Google", 
    family:"Pixel", 
    model:"3a", 
    year:2019, 
    type:"phone", 
    esim:true, 
    note:"Not including phones bought in Japan or with Verizon service" 
  },
  { 
    id: id("Google","Pixel","3a XL"), 
    brand:"Google", 
    family:"Pixel", 
    model:"3a XL", 
    year:2019, 
    type:"phone", 
    esim:true, 
    note:"Same restrictions as Pixel 3a" 
  },

  // Pixel 4 Series (2019)
  { 
    id: id("Google","Pixel","4"), 
    brand:"Google", 
    family:"Pixel", 
    model:"4", 
    year:2019, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Google","Pixel","4a"), 
    brand:"Google", 
    family:"Pixel", 
    model:"4a", 
    year:2020, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Google","Pixel","4 XL"), 
    brand:"Google", 
    family:"Pixel", 
    model:"4 XL", 
    year:2019, 
    type:"phone", 
    esim:true 
  },

  // Pixel 5 Series (2020)
  { 
    id: id("Google","Pixel","5"), 
    brand:"Google", 
    family:"Pixel", 
    model:"5", 
    year:2020, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Google","Pixel","5a"), 
    brand:"Google", 
    family:"Pixel", 
    model:"5a", 
    year:2021, 
    type:"phone", 
    esim:true 
  },

  // Pixel 6 Series (2021)
  { 
    id: id("Google","Pixel","6"), 
    brand:"Google", 
    family:"Pixel", 
    model:"6", 
    year:2021, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Google","Pixel","6a"), 
    brand:"Google", 
    family:"Pixel", 
    model:"6a", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Google","Pixel","6 Pro"), 
    brand:"Google", 
    family:"Pixel", 
    model:"6 Pro", 
    year:2021, 
    type:"phone", 
    esim:true 
  },

  // Pixel 7 Series (2022–2023)
  { 
    id: id("Google","Pixel","7a"), 
    brand:"Google", 
    family:"Pixel", 
    model:"7a", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Google","Pixel","7"), 
    brand:"Google", 
    family:"Pixel", 
    model:"7", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Google","Pixel","7 Pro"), 
    brand:"Google", 
    family:"Pixel", 
    model:"7 Pro", 
    year:2022, 
    type:"phone", 
    esim:true 
  },

  // Pixel 8 Series (2023–2024)
  { 
    id: id("Google","Pixel","8a"), 
    brand:"Google", 
    family:"Pixel", 
    model:"8a", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Google","Pixel","8"), 
    brand:"Google", 
    family:"Pixel", 
    model:"8", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Google","Pixel","8 Pro"), 
    brand:"Google", 
    family:"Pixel", 
    model:"8 Pro", 
    year:2023, 
    type:"phone", 
    esim:true 
  },

  // Pixel Fold (2023)
  { 
    id: id("Google","Pixel","Fold"), 
    brand:"Google", 
    family:"Pixel", 
    model:"Fold", 
    year:2023, 
    type:"phone", 
    esim:true 
  },

  // Pixel 9 Series (2024)
  { 
    id: id("Google","Pixel","9"), 
    brand:"Google", 
    family:"Pixel", 
    model:"9", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Google","Pixel","9 Pro"), 
    brand:"Google", 
    family:"Pixel", 
    model:"9 Pro", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Google","Pixel","9 Pro XL"), 
    brand:"Google", 
    family:"Pixel", 
    model:"9 Pro XL", 
    year:2024, 
    type:"phone", 
    esim:true 
  },

  // Pixel 10 Series (2025, expected)
  { 
    id: id("Google","Pixel","10"), 
    brand:"Google", 
    family:"Pixel", 
    model:"10", 
    year:2025, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Google","Pixel","10 Pro"), 
    brand:"Google", 
    family:"Pixel", 
    model:"10 Pro", 
    year:2025, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Google","Pixel","10 Pro XL"), 
    brand:"Google", 
    family:"Pixel", 
    model:"10 Pro XL", 
    year:2025, 
    type:"phone", 
    esim:true 
  },

  // ------------------- Huawei -------------------
  { 
    id: id("Huawei","P","P40"), 
    brand:"Huawei", 
    family:"P", 
    model:"P40", 
    year:2020, 
    type:"phone", 
    esim:true, 
    note:"eSIM support varies by region" 
  },
  { 
    id: id("Huawei","P","P40 Pro"), 
    brand:"Huawei", 
    family:"P", 
    model:"P40 Pro", 
    year:2020, 
    type:"phone", 
    esim:true, 
    note:"eSIM support varies by region" 
  },
  { 
    id: id("Huawei","Mate", "40 Pro"), 
    brand:"Huawei", 
    family:"Mate", 
    model:"Mate 40 Pro", 
    year:2020, 
    type:"phone", 
    esim:true, 
    note:"eSIM supported in select markets" 
  },
  { 
    id: id("Huawei","Pura", "70 Pro"), 
    brand:"Huawei", 
    family:"Pura", 
    model:"70 Pro", 
    year:2024, 
    type:"phone", 
    esim:true 
  },

  // ------------------- Oppo -------------------
  { 
    id: id("Oppo","Find", "X3"), 
    brand:"Oppo", 
    family:"Find", 
    model:"X3", 
    year:2021, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Oppo","Find", "X3 Pro"), 
    brand:"Oppo", 
    family:"Find", 
    model:"X3 Pro", 
    year:2021, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Oppo","Find", "N2 Flip"), 
    brand:"Oppo", 
    family:"Find", 
    model:"N2 Flip", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Oppo","Reno", "5A"), 
    brand:"Oppo", 
    family:"Reno", 
    model:"5A", 
    year:2021, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Oppo","Reno", "6 Pro 5G"), 
    brand:"Oppo", 
    family:"Reno", 
    model:"6 Pro 5G", 
    year:2021, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Oppo","Reno", "9A"), 
    brand:"Oppo", 
    family:"Reno", 
    model:"9A", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Oppo","Find", "X5"), 
    brand:"Oppo", 
    family:"Find", 
    model:"X5", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Oppo","Find", "X5 Pro"), 
    brand:"Oppo", 
    family:"Find", 
    model:"X5 Pro", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Oppo", "A", "A55s 5G"), 
    brand:"Oppo", 
    family:"A", 
    model:"A55s 5G", 
    year:2021, 
    type:"phone", 
    esim:true, 
    note:"eSIM support in limited regions" 
  },
  { 
    id: id("Oppo","Find", "N3"), 
    brand:"Oppo", 
    family:"Find", 
    model:"N3", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Oppo","Find", "N3 Flip"), 
    brand:"Oppo", 
    family:"Find", 
    model:"N3 Flip", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Oppo","Find", "X8"), 
    brand:"Oppo", 
    family:"Find", 
    model:"X8", 
    year:2025, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Oppo","Find", "X8 Pro"), 
    brand:"Oppo", 
    family:"Find", 
    model:"X8 Pro", 
    year:2025, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Oppo","Reno", "14"), 
    brand:"Oppo", 
    family:"Reno", 
    model:"14", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Oppo","Reno", "14 Pro"), 
    brand:"Oppo", 
    family:"Reno", 
    model:"14 Pro", 
    year:2024, 
    type:"phone", 
    esim:true 
  },

  // ------------------- Sony -------------------
  { 
    id: id("Sony","Xperia","10 III Lite"), 
    brand:"Sony", 
    family:"Xperia", 
    model:"10 III Lite", 
    year:2021, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Sony","Xperia","10 IV"), 
    brand:"Sony", 
    family:"Xperia", 
    model:"10 IV", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Sony","Xperia","10 V"), 
    brand:"Sony", 
    family:"Xperia", 
    model:"10 V", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Sony","Xperia","1 IV"), 
    brand:"Sony", 
    family:"Xperia", 
    model:"1 IV", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Sony","Xperia","5 IV"), 
    brand:"Sony", 
    family:"Xperia", 
    model:"5 IV", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Sony","Xperia","1 V"), 
    brand:"Sony", 
    family:"Xperia", 
    model:"1 V", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Sony","Xperia","Ace III"), 
    brand:"Sony", 
    family:"Xperia", 
    model:"Ace III", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Sony","Xperia","5 V"), 
    brand:"Sony", 
    family:"Xperia", 
    model:"5 V", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Sony","Xperia","1 VI"), 
    brand:"Sony", 
    family:"Xperia", 
    model:"1 VI", 
    year:2024, 
    type:"phone", 
    esim:true 
  },

  // ------------------- Xiaomi -------------------
  { 
    id: id("Xiaomi","Mi","12T Pro"), 
    brand:"Xiaomi", 
    family:"Mi", 
    model:"12T Pro", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Xiaomi","Mi","13"), 
    brand:"Xiaomi", 
    family:"Mi", 
    model:"13", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Xiaomi","Mi","13 Lite"), 
    brand:"Xiaomi", 
    family:"Mi", 
    model:"13 Lite", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Xiaomi","Mi","13 Pro"), 
    brand:"Xiaomi", 
    family:"Mi", 
    model:"13 Pro", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Xiaomi","Mi","13T"), 
    brand:"Xiaomi", 
    family:"Mi", 
    model:"13T", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Xiaomi","Mi","13T Pro"), 
    brand:"Xiaomi", 
    family:"Mi", 
    model:"13T Pro", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Xiaomi","Mi","14"), 
    brand:"Xiaomi", 
    family:"Mi", 
    model:"14", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Xiaomi","Mi","14 Pro"), 
    brand:"Xiaomi", 
    family:"Mi", 
    model:"14 Pro", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Xiaomi","Mi","14T"), 
    brand:"Xiaomi", 
    family:"Mi", 
    model:"14T", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Xiaomi","Mi","14T Pro"), 
    brand:"Xiaomi", 
    family:"Mi", 
    model:"14T Pro", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Xiaomi","Redmi Note","13 Pro+"), 
    brand:"Xiaomi", 
    family:"Redmi Note", 
    model:"13 Pro+", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Xiaomi","Redmi Note","14 Pro"), 
    brand:"Xiaomi", 
    family:"Redmi Note", 
    model:"14 Pro", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Xiaomi","Redmi Note","14 Pro+"), 
    brand:"Xiaomi", 
    family:"Redmi Note", 
    model:"14 Pro+", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Xiaomi","Poco","X7"), 
    brand:"Xiaomi", 
    family:"Poco", 
    model:"X7", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Xiaomi","Mi","15"), 
    brand:"Xiaomi", 
    family:"Mi", 
    model:"15", 
    year:2025, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Xiaomi","Mi","15 Ultra"), 
    brand:"Xiaomi", 
    family:"Mi", 
    model:"15 Ultra", 
    year:2025, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Xiaomi","Mi","15T"), 
    brand:"Xiaomi", 
    family:"Mi", 
    model:"15T", 
    year:2025, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Xiaomi","Mi","15T Pro"), 
    brand:"Xiaomi", 
    family:"Mi", 
    model:"15T Pro", 
    year:2025, 
    type:"phone", 
    esim:true 
  },

  // Motorola Razr Series
  { 
    id: id("Motorola","Razr","2019"), 
    brand:"Motorola", 
    family:"Razr", 
    model:"2019", 
    year:2019, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Razr","2022"), 
    brand:"Motorola", 
    family:"Razr", 
    model:"2022", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Razr","5G"), 
    brand:"Motorola", 
    family:"Razr", 
    model:"5G", 
    year:2020, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Razr","40"), 
    brand:"Motorola", 
    family:"Razr", 
    model:"40", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Razr","40 Ultra"), 
    brand:"Motorola", 
    family:"Razr", 
    model:"40 Ultra", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Razr+","2023"), 
    brand:"Motorola", 
    family:"Razr", 
    model:"+", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Razr+","2024"), 
    brand:"Motorola", 
    family:"Razr", 
    model:"+", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Razr","2024"), 
    brand:"Motorola", 
    family:"Razr", 
    model:"2024", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Razr","60"), 
    brand:"Motorola", 
    family:"Razr", 
    model:"60", 
    year:2025, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Razr","60 Ultra"), 
    brand:"Motorola", 
    family:"Razr", 
    model:"60 Ultra", 
    year:2025, 
    type:"phone", 
    esim:true 
  },

  // Motorola Edge Series
  { 
    id: id("Motorola","Edge","2022"), 
    brand:"Motorola", 
    family:"Edge", 
    model:"2022", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Edge","2023"), 
    brand:"Motorola", 
    family:"Edge", 
    model:"2023", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Edge+","2023"), 
    brand:"Motorola", 
    family:"Edge", 
    model:"+ (2023)", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Edge","40"), 
    brand:"Motorola", 
    family:"Edge", 
    model:"40", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Edge","40 Pro"), 
    brand:"Motorola", 
    family:"Edge", 
    model:"40 Pro", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Edge","40 Neo"), 
    brand:"Motorola", 
    family:"Edge", 
    model:"40 Neo", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Edge","50 Pro"), 
    brand:"Motorola", 
    family:"Edge", 
    model:"50 Pro", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Edge","50 Ultra"), 
    brand:"Motorola", 
    family:"Edge", 
    model:"50 Ultra", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Edge","50 Fusion"), 
    brand:"Motorola", 
    family:"Edge", 
    model:"50 Fusion", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Edge","60"), 
    brand:"Motorola", 
    family:"Edge", 
    model:"60", 
    year:2025, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Edge","60 Pro"), 
    brand:"Motorola", 
    family:"Edge", 
    model:"60 Pro", 
    year:2025, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Edge","60 Fusion"), 
    brand:"Motorola", 
    family:"Edge", 
    model:"60 Fusion", 
    year:2025, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Edge","60 Stylus"), 
    brand:"Motorola", 
    family:"Edge", 
    model:"60 Stylus", 
    year:2025, 
    type:"phone", 
    esim:true 
  },

  // Motorola Moto G Series
  { 
    id: id("Motorola","Moto G","Power 5G (2024)"), 
    brand:"Motorola", 
    family:"Moto G", 
    model:"Power 5G (2024)", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Moto G","Stylus 5G (2024)"), 
    brand:"Motorola", 
    family:"Moto G", 
    model:"Stylus 5G (2024)", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Moto G","35"), 
    brand:"Motorola", 
    family:"Moto G", 
    model:"35", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Moto G","53"), 
    brand:"Motorola", 
    family:"Moto G", 
    model:"53", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Moto G","54"), 
    brand:"Motorola", 
    family:"Moto G", 
    model:"54", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Moto G","G52J 5G"), 
    brand:"Motorola", 
    family:"Moto G", 
    model:"G52J 5G", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Moto G","G52J 5G II"), 
    brand:"Motorola", 
    family:"Moto G", 
    model:"G52J 5G II", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Moto G","G53J 5G"), 
    brand:"Motorola", 
    family:"Moto G", 
    model:"G53J 5G", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Moto G","G54 5G"), 
    brand:"Motorola", 
    family:"Moto G", 
    model:"G54 5G", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Moto G","G84"), 
    brand:"Motorola", 
    family:"Moto G", 
    model:"G84", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Motorola","Moto G","G34"), 
    brand:"Motorola", 
    family:"Moto G", 
    model:"G34", 
    year:2023, 
    type:"phone", 
    esim:true 
  },

  // ----------------- Sharp AQUOS -----------------
  { 
    id: id("Sharp","AQUOS","sense4 lite"), 
    brand:"Sharp", 
    family:"AQUOS", 
    model:"sense4 lite", 
    year:2020, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Sharp","AQUOS","Sense6s"), 
    brand:"Sharp", 
    family:"AQUOS", 
    model:"Sense6s", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Sharp","AQUOS","sense7"), 
    brand:"Sharp", 
    family:"AQUOS", 
    model:"sense7", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Sharp","AQUOS","sense7plus"), 
    brand:"Sharp", 
    family:"AQUOS", 
    model:"sense7plus", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Sharp","AQUOS","Wish"), 
    brand:"Sharp", 
    family:"AQUOS", 
    model:"Wish", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Sharp","AQUOS","wish 2 SHG08"), 
    brand:"Sharp", 
    family:"AQUOS", 
    model:"wish 2 SHG08", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Sharp","AQUOS","wish3"), 
    brand:"Sharp", 
    family:"AQUOS", 
    model:"wish3", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Sharp","AQUOS","zero6"), 
    brand:"Sharp", 
    family:"AQUOS", 
    model:"zero6", 
    year:2021, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Sharp","AQUOS","Simple Sumaho6"), 
    brand:"Sharp", 
    family:"AQUOS", 
    model:"Simple Sumaho6", 
    year:2021, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Sharp","AQUOS","R7"), 
    brand:"Sharp", 
    family:"AQUOS", 
    model:"R7", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Sharp","AQUOS","R8"), 
    brand:"Sharp", 
    family:"AQUOS", 
    model:"R8", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Sharp","AQUOS","R8 Pro"), 
    brand:"Sharp", 
    family:"AQUOS", 
    model:"R8 Pro", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Sharp","AQUOS","sense8"), 
    brand:"Sharp", 
    family:"AQUOS", 
    model:"sense8", 
    year:2023, 
    type:"phone", 
    esim:true 
  },

  // ----------------- Rakuten -----------------
  { 
    id: id("Rakuten","Mini",""), 
    brand:"Rakuten", 
    family:"Mini", 
    model:"Mini", 
    year:2020, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Rakuten","Big-S",""), 
    brand:"Rakuten", 
    family:"Big", 
    model:"Big-S", 
    year:2021, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Rakuten","Big",""), 
    brand:"Rakuten", 
    family:"Big", 
    model:"Big", 
    year:2020, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Rakuten","Hand",""), 
    brand:"Rakuten", 
    family:"Hand", 
    model:"Hand", 
    year:2020, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Rakuten","Hand","5G"), 
    brand:"Rakuten", 
    family:"Hand", 
    model:"Hand 5G", 
    year:2021, 
    type:"phone", 
    esim:true 
  },

  // ----------------- Honor -----------------
  { 
    id: id("Honor","Magic","4 Pro"), 
    brand:"Honor", 
    family:"Magic", 
    model:"4 Pro", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Honor","Magic","5 Pro"), 
    brand:"Honor", 
    family:"Magic", 
    model:"5 Pro", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Honor","Magic","6 Pro"), 
    brand:"Honor", 
    family:"Magic", 
    model:"6 Pro", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Honor","90",""), 
    brand:"Honor", 
    family:"", 
    model:"90", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Honor","X8",""), 
    brand:"Honor", 
    family:"X", 
    model:"X8", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Honor","200 Pro",""), 
    brand:"Honor", 
    family:"", 
    model:"200 Pro", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Honor","Magic","V2"), 
    brand:"Honor", 
    family:"Magic", 
    model:"V2", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Honor","Magic","V3"), 
    brand:"Honor", 
    family:"Magic", 
    model:"V3", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Honor","400 Lite",""), 
    brand:"Honor", 
    family:"", 
    model:"400 Lite", 
    year:2024, 
    type:"phone", 
    esim:true 
  },

  // ----------------- Vivo -----------------
  { 
    id: id("Vivo","X","80 Pro"), 
    brand:"Vivo", 
    family:"X", 
    model:"80 Pro", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Vivo","X","90 Pro"), 
    brand:"Vivo", 
    family:"X", 
    model:"90 Pro", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Vivo","X","100 Pro"), 
    brand:"Vivo", 
    family:"X", 
    model:"100 Pro", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Vivo","V","29"), 
    brand:"Vivo", 
    family:"V", 
    model:"29", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Vivo","V","29 Lite"), 
    brand:"Vivo", 
    family:"V", 
    model:"29 Lite", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Vivo","V","29 Lite 5G"), 
    brand:"Vivo", 
    family:"V", 
    model:"29 Lite 5G", 
    year:2023, 
    type:"phone", 
    esim:true, 
    note:"eSIM supported only in Europe" 
  },
  { 
    id: id("Vivo","V","40"), 
    brand:"Vivo", 
    family:"V", 
    model:"40", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Vivo","V","40 Lite"), 
    brand:"Vivo", 
    family:"V", 
    model:"40 Lite", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Vivo","V","40 SE"), 
    brand:"Vivo", 
    family:"V", 
    model:"40 SE", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Vivo","X","200"), 
    brand:"Vivo", 
    family:"X", 
    model:"200", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Vivo","X","200s"), 
    brand:"Vivo", 
    family:"X", 
    model:"200s", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Vivo","X","200 Pro"), 
    brand:"Vivo", 
    family:"X", 
    model:"200 Pro", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Vivo","X","200 FE"), 
    brand:"Vivo", 
    family:"X", 
    model:"200 FE", 
    year:2024, 
    type:"phone", 
    esim:true 
  },

  // ----------------- Gemini -----------------
  { 
    id: id("Gemini","PDA",""), 
    brand:"Gemini", 
    family:"PDA", 
    model:"PDA", 
    year:2019, 
    type:"phone", 
    esim:true 
  },

  // ----------------- Fairphone -----------------
  { 
    id: id("Fairphone","4",""), 
    brand:"Fairphone", 
    family:"Fairphone", 
    model:"4", 
    year:2021, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Fairphone","5",""), 
    brand:"Fairphone", 
    family:"Fairphone", 
    model:"5", 
    year:2023, 
    type:"phone", 
    esim:true 
  },

  // ----------------- DOOGEE -----------------
  { 
    id: id("DOOGEE","V30",""), 
    brand:"DOOGEE", 
    family:"V", 
    model:"30", 
    year:2023, 
    type:"phone", 
    esim:true 
  },

  // ----------------- OnePlus -----------------
  { 
    id: id("OnePlus","Open",""), 
    brand:"OnePlus", 
    family:"Open", 
    model:"Open", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("OnePlus","11",""), 
    brand:"OnePlus", 
    family:"", 
    model:"11", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("OnePlus","12",""), 
    brand:"OnePlus", 
    family:"", 
    model:"12", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("OnePlus","13",""), 
    brand:"OnePlus", 
    family:"", 
    model:"13", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("OnePlus","13R",""), 
    brand:"OnePlus", 
    family:"", 
    model:"13R", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("OnePlus","13T",""), 
    brand:"OnePlus", 
    family:"", 
    model:"13T", 
    year:2024, 
    type:"phone", 
    esim:true 
  },

  // ----------------- HAMMER -----------------
  { 
    id: id("HAMMER","Blade","3"), 
    brand:"HAMMER", 
    family:"Blade", 
    model:"3", 
    year:2021, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("HAMMER","Explorer","PRO"), 
    brand:"HAMMER", 
    family:"Explorer", 
    model:"PRO", 
    year:2021, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("HAMMER","Blade","5G"), 
    brand:"HAMMER", 
    family:"Blade", 
    model:"5G", 
    year:2022, 
    type:"phone", 
    esim:true 
  },

  // ----------------- Nokia -----------------
  { 
    id: id("Nokia","XR21",""), 
    brand:"Nokia", 
    family:"XR", 
    model:"21", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Nokia","X30",""), 
    brand:"Nokia", 
    family:"X", 
    model:"30", 
    year:2022, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Nokia","G60","5G"), 
    brand:"Nokia", 
    family:"G", 
    model:"60 5G", 
    year:2022, 
    type:"phone", 
    esim:true 
  },

  // ----------------- myPhone -----------------
  { 
    id: id("myPhone","NOW","eSIM"), 
    brand:"myPhone", 
    family:"NOW", 
    model:"eSIM", 
    year:2022, 
    type:"phone", 
    esim:true 
  },

  // ----------------- OUKITEL -----------------
  { 
    id: id("OUKITEL","WP30","Pro"), 
    brand:"OUKITEL", 
    family:"WP", 
    model:"30 Pro", 
    year:2023, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("OUKITEL","WP33","Pro"), 
    brand:"OUKITEL", 
    family:"WP", 
    model:"33 Pro", 
    year:2024, 
    type:"phone", 
    esim:true 
  },

  // ----------------- Nuu -----------------
  { 
    id: id("Nuu","X5",""), 
    brand:"Nuu", 
    family:"X", 
    model:"5", 
    year:2022, 
    type:"phone", 
    esim:true 
  },

  // ----------------- ZTE -----------------
  { 
    id: id("ZTE","Nubia","Flip"), 
    brand:"ZTE", 
    family:"Nubia", 
    model:"Flip", 
    year:2023, 
    type:"phone", 
    esim:true 
  },

  // ----------------- TCL -----------------
  { 
    id: id("TCL","50","5G"), 
    brand:"TCL", 
    family:"", 
    model:"50 5G", 
    year:2023, 
    type:"phone", 
    esim:true 
  },

  // ----------------- Asus -----------------
  { 
    id: id("Asus","ROG Phone","9"), 
    brand:"Asus", 
    family:"ROG Phone", 
    model:"9", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Asus","ROG Phone","9 Pro"), 
    brand:"Asus", 
    family:"ROG Phone", 
    model:"9 Pro", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Asus","Zenfone","12 Ultra"), 
    brand:"Asus", 
    family:"Zenfone", 
    model:"12 Ultra", 
    year:2024, 
    type:"phone", 
    esim:true 
  },

  // ----------------- Realme -----------------
  { 
    id: id("Realme","14 Pro+",""), 
    brand:"Realme", 
    family:"", 
    model:"14 Pro+", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Realme","GT","7"), 
    brand:"Realme", 
    family:"GT", 
    model:"7", 
    year:2024, 
    type:"phone", 
    esim:true 
  },

  // ----------------- Nothing -----------------
  { 
    id: id("Nothing","Phone","3"), 
    brand:"Nothing", 
    family:"Phone", 
    model:"3", 
    year:2024, 
    type:"phone", 
    esim:true 
  },
  { 
    id: id("Nothing","Phone","3a Pro"), 
    brand:"Nothing", 
    family:"Phone", 
    model:"3a Pro", 
    year:2024, 
    type:"phone", 
    esim:true 
  },

  // Tablets (examples)
  // ----------------- Apple iPad -----------------
  { 
    id: id("Apple","iPad Pro","13-inch M4"), 
    brand:"Apple", 
    family:"iPad Pro", 
    model:"13-inch M4", 
    year:2024, 
    type:"tablet", 
    esim:true 
  },
  { 
    id: id("Apple","iPad Pro","12.9-inch 3-6 Gen"), 
    brand:"Apple", 
    family:"iPad Pro", 
    model:"12.9-inch 3-6 Gen", 
    year:2020, 
    type:"tablet", 
    esim:true 
  },
  { 
    id: id("Apple","iPad Pro","11-inch M4"), 
    brand:"Apple", 
    family:"iPad Pro", 
    model:"11-inch M4", 
    year:2024, 
    type:"tablet", 
    esim:true 
  },
  { 
    id: id("Apple","iPad Pro","11-inch 1-4 Gen"), 
    brand:"Apple", 
    family:"iPad Pro", 
    model:"11-inch 1-4 Gen", 
    year:2018, 
    type:"tablet", 
    esim:true 
  },
  { 
    id: id("Apple","iPad Air","13-inch M2"), 
    brand:"Apple", 
    family:"iPad Air", 
    model:"13-inch M2", 
    year:2023, 
    type:"tablet", 
    esim:true 
  },
  { 
    id: id("Apple","iPad Air","11-inch M2"), 
    brand:"Apple", 
    family:"iPad Air", 
    model:"11-inch M2", 
    year:2023, 
    type:"tablet", 
    esim:true 
  },
  { 
    id: id("Apple","iPad Air","3-5 Gen"), 
    brand:"Apple", 
    family:"iPad Air", 
    model:"3-5 Gen", 
    year:2019, 
    type:"tablet", 
    esim:true 
  },
  { 
    id: id("Apple","iPad mini","5-6 Gen"), 
    brand:"Apple", 
    family:"iPad mini", 
    model:"5-6 Gen", 
    year:2021, 
    type:"tablet", 
    esim:true 
  },
  { 
    id: id("Apple","iPad","7-10 Gen"), 
    brand:"Apple", 
    family:"iPad", 
    model:"7-10 Gen", 
    year:2020, 
    type:"tablet", 
    esim:true 
  },

  // ----------------- Samsung Galaxy Tab -----------------
  { 
    id: id("Samsung","Galaxy Tab","S9"), 
    brand:"Samsung", 
    family:"Galaxy Tab", 
    model:"S9", 
    year:2024, 
    type:"tablet", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy Tab","S9+"), 
    brand:"Samsung", 
    family:"Galaxy Tab", 
    model:"S9+", 
    year:2024, 
    type:"tablet", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy Tab","S9 Ultra"), 
    brand:"Samsung", 
    family:"Galaxy Tab", 
    model:"S9 Ultra", 
    year:2024, 
    type:"tablet", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy Tab","S9 FE"), 
    brand:"Samsung", 
    family:"Galaxy Tab", 
    model:"S9 FE", 
    year:2024, 
    type:"tablet", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy Tab","S9 FE+"), 
    brand:"Samsung", 
    family:"Galaxy Tab", 
    model:"S9 FE+", 
    year:2024, 
    type:"tablet", 
    esim:true 
  },

  // Watches (examples)
  // ----------------- Apple Watch -----------------
  { id: id("Apple","Watch","Series 3"), brand:"Apple", family:"Watch", model:"Series 3", year:2017, type:"watch", esim:true },
  { 
    id: id("Apple","Watch","Series 4"), 
    brand:"Apple", 
    family:"Watch", 
    model:"Series 4", 
    year:2018, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Apple","Watch","Series 5"), 
    brand:"Apple", 
    family:"Watch", 
    model:"Series 5", 
    year:2019, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Apple","Watch","Series 6"), 
    brand:"Apple", 
    family:"Watch", 
    model:"Series 6", 
    year:2020, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Apple","Watch","Series 7"), 
    brand:"Apple", 
    family:"Watch", 
    model:"Series 7", 
    year:2021, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Apple","Watch","Series 8"), 
    brand:"Apple", 
    family:"Watch", 
    model:"Series 8", 
    year:2022, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Apple","Watch","Series 9"), 
    brand:"Apple", 
    family:"Watch", 
    model:"Series 9", 
    year:2023, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Apple","Watch","Ultra LTE"), 
    brand:"Apple", 
    family:"Watch", 
    model:"Ultra LTE", 
    year:2022, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Apple","Watch","Ultra 2"), 
    brand:"Apple", 
    family:"Watch", 
    model:"Ultra 2", 
    year:2023, 
    type:"watch", 
    esim:true 
  },

  // ----------------- Samsung -----------------
  { 
    id: id("Samsung","Watch",""), 
    brand:"Samsung", 
    family:"Watch", 
    model:"", 
    year:2015, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Samsung","Watch Active 2","4G"), 
    brand:"Samsung", 
    family:"Watch Active 2", 
    model:"4G", 
    year:2019, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Samsung","Watch Active 3","4G"), 
    brand:"Samsung", 
    family:"Watch Active 3", 
    model:"4G", 
    year:2022, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Samsung","Gear 2","3G Classic"), 
    brand:"Samsung", 
    family:"Gear 2", 
    model:"3G Classic", 
    year:2014, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Samsung","Gear S3","Frontier LTE"), 
    brand:"Samsung", 
    family:"Gear S3", 
    model:"Frontier LTE", 
    year:2016, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy Watch 3","LTE"), 
    brand:"Samsung", 
    family:"Galaxy Watch 3", 
    model:"LTE", 
    year:2020, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy Watch 4","LTE"), 
    brand:"Samsung", 
    family:"Galaxy Watch 4", 
    model:"LTE", 
    year:2021, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy Watch 5","LTE"), 
    brand:"Samsung", 
    family:"Galaxy Watch 5", 
    model:"LTE", 
    year:2022, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy Watch 5","Pro"), 
    brand:"Samsung", 
    family:"Galaxy Watch 5", 
    model:"Pro", 
    year:2022, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy Watch 6",""), 
    brand:"Samsung", 
    family:"Galaxy Watch 6", 
    model:"", 
    year:2023, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy Watch 6","Classic"), 
    brand:"Samsung", 
    family:"Galaxy Watch 6", 
    model:"Classic", 
    year:2023, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Samsung","Galaxy Watch 7",""), 
    brand:"Samsung", 
    family:"Galaxy Watch 7", 
    model:"", 
    year:2023, 
    type:"watch", 
    esim:true 
  },

  // ----------------- Google -----------------
  { 
    id: id("Google","Pixel Watch","LTE"), 
    brand:"Google", 
    family:"Pixel Watch", 
    model:"LTE", 
    year:2022, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Google","Pixel Watch 2",""), 
    brand:"Google", 
    family:"Pixel Watch 2", 
    model:"", 
    year:2023, 
    type:"watch", 
    esim:true 
  },

  // ----------------- Xiaomi -----------------
  { 
    id: id("Xiaomi","Watch 2 Pro",""), 
    brand:"Xiaomi", 
    family:"Watch", 
    model:"2 Pro", 
    year:2023, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Xiaomi","Watch S3",""), 
    brand:"Xiaomi", 
    family:"Watch", 
    model:"S3", 
    year:2023, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Xiaomi","Mi Watch",""), 
    brand:"Xiaomi", 
    family:"Mi Watch", 
    model:"", 
    year:2022, 
    type:"watch", 
    esim:true 
  },

  // ----------------- Oppo -----------------
  { 
    id: id("Oppo","Watch X2","Mini"), 
    brand:"Oppo", 
    family:"Watch X2", 
    model:"Mini", 
    year:2023, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Oppo","Watch",""), 
    brand:"Oppo", 
    family:"Watch", 
    model:"", 
    year:2021, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Oppo","Watch 2",""), 
    brand:"Oppo", 
    family:"Watch 2", 
    model:"", 
    year:2022, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Oppo","Watch SE",""), 
    brand:"Oppo", 
    family:"Watch SE", 
    model:"", 
    year:2022, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Oppo","Watch Pro 3",""), 
    brand:"Oppo", 
    family:"Watch Pro", 
    model:"3", 
    year:2023, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Oppo","Watch Pro 4",""), 
    brand:"Oppo", 
    family:"Watch Pro", 
    model:"4", 
    year:2024, 
    type:"watch", 
    esim:true 
  },

  // ----------------- TicWatch -----------------
  { 
    id: id("TicWatch","Pro 5",""), 
    brand:"TicWatch", 
    family:"Pro", 
    model:"5", 
    year:2023, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("TicWatch","Pro","4G/LTE"), 
    brand:"TicWatch", 
    family:"Pro", 
    model:"4G/LTE", 
    year:2022, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("TicWatch","Pro 3 Ultra",""), 
    brand:"TicWatch", 
    family:"Pro", 
    model:"3 Ultra", 
    year:2022, 
    type:"watch", 
    esim:true 
  },

  // ----------------- Huawei -----------------
  { 
    id: id("Huawei","Watch 2",""), 
    brand:"Huawei", 
    family:"Watch 2", 
    model:"", 
    year:2017, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Huawei","Watch 2 Pro",""), 
    brand:"Huawei", 
    family:"Watch 2", 
    model:"Pro", 
    year:2018, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Huawei","Watch 3",""), 
    brand:"Huawei", 
    family:"Watch 3", 
    model:"", 
    year:2021, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Huawei","Watch 3 Active 4G",""), 
    brand:"Huawei", 
    family:"Watch 3", 
    model:"Active 4G", 
    year:2021, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Huawei","Watch 3 Pro",""), 
    brand:"Huawei", 
    family:"Watch 3", 
    model:"Pro", 
    year:2021, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Huawei","Watch 4",""), 
    brand:"Huawei", 
    family:"Watch 4", 
    model:"", 
    year:2022, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Huawei","Watch 4 Pro",""), 
    brand:"Huawei", 
    family:"Watch 4", 
    model:"Pro", 
    year:2022, 
    type:"watch", 
    esim:true 
  },

  // ----------------- Amazfit -----------------
  { 
    id: id("Amazfit","Nexo",""), 
    brand:"Amazfit", 
    family:"Nexo", 
    model:"Nexo", 
    year:2022, 
    type:"watch", 
    esim:true 
  },

  // ----------------- Vivo -----------------
  { 
    id: id("Vivo","Watch 2",""), 
    brand:"Vivo", 
    family:"Watch 2", 
    model:"", 
    year:2023, 
    type:"watch", 
    esim:true 
  },

  // ----------------- Fossil -----------------
  { 
    id: id("Fossil","Gen 5 LTE",""), 
    brand:"Fossil", 
    family:"Gen", 
    model:"5 LTE", 
    year:2021, 
    type:"watch", 
    esim:true 
  },
  { 
    id: id("Fossil","Gen 6 LTE",""), 
    brand:"Fossil", 
    family:"Gen", 
    model:"6 LTE", 
    year:2022, 
    type:"watch", 
    esim:true 
  },

  // ----------------- Garmin -----------------
  { 
    id: id("Garmin","Forerunner 945 LTE",""), 
    brand:"Garmin", 
    family:"Forerunner", 
    model:"945 LTE", 
    year:2020, 
    type:"watch", 
    esim:true 
  },
];

export const BRANDS = Array.from(
  new Set(DEVICES.map((d) => d.brand)),
).sort();

export const TYPES: { value: DeviceType; label: string }[] = [
  { value: "phone", label: "Phone" },
  { value: "tablet", label: "Tablet" },
  { value: "watch", label: "Watch" },
];
navigator