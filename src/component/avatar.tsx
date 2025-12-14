
import { Avatar } from 'antd';

type AvatarListProps = {
    creator:string[],
    assistant:string[],
}

type AvatarGroupProp = {
    title:string,
    list:string[],
    className?:string,
}

const AvatarList:React.FC<AvatarListProps> = ({creator,assistant}) => {

    return (
        <div className="flex">
            <AvatarGroup title="创作者" list={creator} />
            <AvatarGroup title="协作者" list={assistant} className="ml-4" />
        </div>
    )

}

const AvatarGroup:React.FC<AvatarGroupProp> = ({title, list, className}) => {

    return (
        <div className="flex">
            <span className={`text-gray-400 ${className ?? ''}`}>{title}</span>
                <Avatar.Group
                    size={24}
                    max={{
                        count: 2,
                        style: { color: '#f56a00', backgroundColor: '#fde3cf' },
                    }}
                    >
                    {
                        list.map((url:string) => {
                            return (
                                <Avatar size={24} src={new URL(`../assets/avatar/${url}`, import.meta.url).href} />
                            )
                        })
                    }
            </Avatar.Group>            
        </div>
    )
} 

export default AvatarList

