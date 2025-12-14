import { DeleteOutlined, MoreOutlined } from "@ant-design/icons"
import { Dropdown } from "antd"

type DeleteConfirmProps = { 
    parentId:number,
    childId?:number
    setDeleTarget:React.Dispatch<
        React.SetStateAction<{parentId: number, childId?: number} | null> 
    >;
}


const DeleteConfirm = ({parentId, childId, setDeleTarget}:DeleteConfirmProps) => {
    
    return (
        <Dropdown  menu={{
                items:[{
                    key: 'delete', 
                    label:<div > 删除 </div>,
                    icon: <DeleteOutlined  />                                                              
                }],
                onClick:() => setDeleTarget({parentId:parentId, childId:childId}) 
            }}
            
            >
            <MoreOutlined  />
        </Dropdown> 

    )
}

export default DeleteConfirm