import type { Bar } from "../type";
import DeleteConfirm from "./DeleteConfirm";
type HistoryListProps = Bar & {
    setDeleTarget:React.Dispatch<
        React.SetStateAction<{parentId: number, childId?: number} | null> 
    >;
}

const HistoryList:React.FC<HistoryListProps> =  ({data,id,setDeleTarget}) => {

    return (
        <div>
            {
                    data!.map((it) => {
                    return (
                            <div className='flex justify-between mx-4 p-2 border-b border-gray-300 hover:bg-gray-100' key={it.id}>
                                <span>{it.title}</span>
                                <span>{it.from} - {it.to} </span>
                                <span>{ it.location }</span>
                                <span>{it.hoster}</span>
                                <div className='cursor-pointer'>
                                    <DeleteConfirm  parentId={id} childId={it.id} setDeleTarget={setDeleTarget} />
                                </div>
                            </div>
                        )
                    })
                
            }
        </div>
    )
}

export default HistoryList