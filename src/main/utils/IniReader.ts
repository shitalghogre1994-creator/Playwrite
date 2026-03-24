// import * as properties from 'properties-reader';
//
// class IniReader {
//     private data: properties.PropertiesReader;
//
//     constructor(private filePath: string) {
//         this.data = properties(filePath);
//     }
//
//     public getValue(section: string, key: string): string | undefined {
//         try {
//             return this.data.get(`${section}.${key}`);
//         } catch (error) {
//             console.error('Error reading INI file:', error);
//             return undefined;
//         }
//     }
//
//     public getAllValues(): properties.PropertiesReader {
//         return this.data;
//     }
// }
//
// // Example usage:
// const reader = new IniReader('example.ini');
//
// // Get a specific value
// const value = reader.getValue('Section1', 'Key1');
// console.log('Value:', value);
//
// // Get all parsed data
// const allData = reader.getAllValues().path();
// console.log('All data:', allData);
