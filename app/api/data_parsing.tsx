import Papa from "papaparse";
import { SqlValue } from "sql.js";

export interface Project {
    id: number;
    path: string;
    name: string;
    //visibility: boolean;
    platform: string[];
    target_platform: string;
    input_control: string[];
    description: string;
    yt_id: string,
    sc: string;
    unity_version: string;
    dependencies: string[];
}

export function DB2Project(values: SqlValue[]) {
    return {
        id: values[0] as number,
        path: values[1] as string,
        name: values[2] as string,
        //visibility: (values[3] as number) === 1,
        platform: (values[4] as string).split(",").map(x => x.trim()).filter(x => x !== ""),
        target_platform: values[5] as string,
        input_control: (values[6] as string).split(",").map(x => x.trim()).filter(x => x !== ""),
        description: values[7] as string,
        yt_id: values[8] as string,
        sc: values[9] as string,
        unity_version: values[10] as string,
        dependencies: (values[11] as string).split(",").map(x => x.trim()).filter(x => x !== ""),
    }
}


export function TransformField(value: string, field: string | number) {
    if (value != undefined 
      && field === "platform" 
      || field === "input_control" 
      || field === "dependencies"
    ){
      return value.split(',').map(item => item.trim()).filter(x => x != "").sort();
    } else if(value != undefined
      && field === "visibility"
    ){
      return value.toLowerCase() === "true" ? true : false;
    }
    else return value;
}