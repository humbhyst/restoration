import type { Bar } from "../type"
import TaskCard from "./Bar"
import type { StateKeyType } from "../type"


export type ProcessedDataType = Record<StateKeyType,Bar[]>

type StateActionType = {
    StateKey:StateKeyType,
    ProcessedData:ProcessedDataType
}

const StateSection:React.FC<StateActionType> = ({StateKey, ProcessedData}) => {
    
    return (
        <div key={StateKey}>
            <h2 className='text-[24px] font-bold pl-2 mb-2'>{StateKey}</h2>
            {
              ProcessedData[StateKey]
              && ProcessedData[StateKey]!.map((it:Bar) => {
                return (
                      <TaskCard {...it} key={it.id} />
                )
              }) 
            }
        </div>        
    )
}

export default StateSection