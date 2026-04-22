import { useState } from "react";

type Props = {
    keys:string;
}

export default function Input({keys} : Props)
{
    const [value, setValue] = useState<Set<string>>(new Set([]));

    
    return (
    <div className="w-1/2 h-full content-center">
          <input className="w-full h-full focus:outline-none" type="text" placeholder={keys} value={Array.from(value).join(" + ")} onKeyDown={(e) => {
            e.preventDefault();
            const key = e.key;
            setValue(new Set([...value, key]));
            if(value.size === 3)
                setValue(new Set([]));
          }}/>
        </div>
        )
}