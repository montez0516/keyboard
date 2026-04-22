import Input from "./components/input";
export default function App()
{
  const keys = [{name:"test", keys:"ctrl + alt + b", command:"echo \"test\""}, {name:"test 1", keys:"ctrl + alt + b + c"}];
  return (
    <div className="w-full h-full dark:bg-neutral-700 flex flex-col items-center">
    {keys.map((key) => (
      <div key={key.name} className="w-1/2 h-1/10 p-2">
        <div className="w-full h-full bg-neutral-800 dark:text-white rounded-md flex flex-row">
        <div className="w-1/2 h-full content-center pl-2 capitalize">
          <span>
            {key.name}
          </span>
        </div>
        <Input keys={key.keys}/>
        </div>
      </div>
    ))}
    </div>
  )
}