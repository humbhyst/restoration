import { observer } from 'mobx-react-lite';
import StateSection from './component/StateSection';
import type { ProcessedDataType } from './component/StateSection';
import type { StateKeyType } from './type';
import { useStore } from './hook';


const App = observer(() => {
  const store = useStore()
  const data = store.MockData
  const keys:StateKeyType[] =  ['Running', 'Stop', 'Coming', 'Past']
  const ProcessedData: ProcessedDataType = keys.reduce((acc,key) => {
      acc[key] = data.filter(it => it.state === key)
      return acc
  },{} as ProcessedDataType)
    
  

  return (
    <>
  
        <div className='mx-auto mt-4 overflow-auto' >
            {
                <div className=''>
                  {
                    keys.map((key:StateKeyType) => {
                      return (
                        <StateSection key={key} StateKey={key} ProcessedData={ProcessedData} />
                      )
                    })
                  }
                </div>
              
            }
        </div>
   

    </>
  )
})

export default App
