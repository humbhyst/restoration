import {Button, Card,Modal } from 'antd'
import type { Bar } from '../type'
import '../TaskCard.css';
import { useState } from 'react';
import {DoubleRightOutlined, RightCircleOutlined, DownCircleOutlined  } from '@ant-design/icons'
import HistoryList from './HistoryList';
import DeleteConfirm from './DeleteConfirm';
import AvatarList from './avatar';
import { useStore } from '../hook';

function color(state:Bar['state']) {
    switch(state) {
        case 'Running' :
            return 'bg-orange-500'
        case  'Stop' :
            return 'bg-sky-500'
        case 'Coming': 
            return 'bg-green-500'
        case  'Past':
            return 'bg-gray-300'
        default :
            return new Error('it must be a state')
    }
}

type CollapseBtnProps = { 
    props:Bar,
    display:string,
    setDisplay:React.Dispatch<React.SetStateAction<string>>,
}

function CollapseBtn({props,display,setDisplay}:CollapseBtnProps) {

    if(props.state !== 'Past') {
        return (
            <p className='py-2'>{props.title}  {<DoubleRightOutlined />} {props.remark}</p>
        )
    } else {
        return (
                 <div className='pt-2'>
                {
                    display === 'close' 
                    ? <RightCircleOutlined  onClick={() => setDisplay('open')} /> 
                    : <DownCircleOutlined  onClick={() => setDisplay('close')}/>
                }
                <span className='pl-2'>{props.title}</span>
                </div>
        )
    }

}

export default function TaskCard(props:Bar) {

    const { state,from,to,location,studio,game } = props
    const [isHover,setHover] = useState(false)
    const label = isHover ? '进入直播' : '继续直播';
    const [display,setDisplay] = useState('close')
    const [deleTarget, setDeleTarget] = useState<{parentId: number; childId?: number} | null>(null);
    const store = useStore()

    const handleConfirm = () => {
        if(!deleTarget) return;
        store.deleteItem(deleTarget.parentId, deleTarget.childId)
        setDeleTarget(null)
    }
    
    return (
        <div className='rounded-lg bg-white m-1 mb-3 text-[14px] min-w-[980px]' >
            <div className='w-full task-card_item items-stretch! h-full min-h-0'>
                <div className={`w-2 ${color(state)}  rounded-l-lg`}></div>
                <div className='flex flex-col flex-1 py-2'>
                    <div className='flex '>
                             <Card className='flex-2 min-w-70' style={{ boxShadow: 'none' }} variant='borderless'  >
                                <span className='px-2 bg-[#E9EDF6] text-[#32529C] py-1 rounded mr-1'>{studio}</span>
                                <span className='bg-[#F6DBC9] text-[#A55626] px-2 py-1 rounded-xl'>{`${game}`}</span>
                                <CollapseBtn props={props} display={display} setDisplay={setDisplay} />
                                <AvatarList creator={props.creator} assistant={props.assitant} />
                            </Card>
                            <div className='flex-col! relative vertical-line-left flex-2 task-card_item'>
                                <div>{from}</div>
                                <div className='w-full flex p-1'>
                                    <span className='border-r flex-1'> &nbsp; </span><span className='flex-1'></span>
                                </div>
                                <div>{to}</div>
                            </div>
                            <div className='flex-3 task-card_item vertical-line-left'>{location}</div>
                            <div className='flex-3 task-card_item vertical-line-left justify-end! p-2'>
                                {
                                    state !== 'Past' 
                                    &&  <Button 
                                            style={
                                                    {
                                                        backgroundColor:isHover ? 'blue' : '',
                                                        color:isHover ? 'white' : '#3B4994'
                                                    }
                                                } 
                                            variant="outlined"
                                            size={'large'}
                                            onMouseOver={() => setHover(true)} 
                                            onMouseLeave={() => setHover(false)} 
                                            >
                                            {label}
                                        </Button>
                                }

                                <div className=' rounded-full size-8 flex justify-center items-center m-2 bg-gray-300 mr-4 cursor-pointer'>
                                    <DeleteConfirm parentId={props.id}  setDeleTarget={setDeleTarget} />
                                </div>
                            </div>
                    </div>
                    {
                        state == 'Past' && display == 'open'
                        && <HistoryList {...props} setDeleTarget={setDeleTarget} />
                    }


                </div>

            </div>

            <Modal
                title="确定要删除吗？"
                centered
                open={!!deleTarget}
                onOk={handleConfirm}
                onCancel={() => setDeleTarget(null)}
                width={1000}>
            </Modal>            
           
        </div>


    )
}
