import { makeAutoObservable } from "mobx"
import { createContext, type ReactNode } from "react"

 const MockData = [
    {
        studio:'天美',
        game:'王者荣耀',
        title:'NGR流失访谈',
        from:'2024-10-11 18:00:00',
        to:'2024-10-11 19:00:00',
        location:'端手游体验式(深圳-D1-0445)',
        state:'Running',
        remark:'Product',
        id:1,
        creator:['1.jfif','2.png','3.png','4.png','5.png','6.png'],
        assitant:['1.jfif','2.png','3.png','4.png','5.png','6.png'],
    },
    {
        studio:'天美',
        game:'王者荣耀',
        title:'NGR流失访谈',
        from:'2024-10-11 18:00:00',
        to:'2024-10-11 19:00:00',
        location:'端手游体验式(深圳-D1-0445)',
        state:'Stop',
        remark:'Day5 AM',
        id:2,
        creator:['1.jfif','2.png','3.png','4.png','5.png','6.png'],
        assitant:['1.jfif','2.png','3.png','4.png','5.png','6.png'],
    },
    {
        studio:'天美',
        game:'王者荣耀',
        title:'NGR流失访谈',
        from:'2024-10-11 18:00:00',
        to:'2024-10-11 19:00:00',
        location:'端手游体验式(深圳-D1-0445)',
        state:'Coming',
        remark:'Day5 AM',
        id:3,
        creator:['1.jfif','2.png','3.png','4.png','5.png','6.png'],
        assitant:['1.jfif','2.png','3.png','4.png','5.png','6.png'],        
    },
    {
        studio:'天美',
        game:'王者荣耀',
        title:'NGR流失访谈',
        from:'2024-08-19',
        to:'2024-08-21',
        location:'端手游体验式(深圳-D1-0445)',
        state:'Past',
        data:[
            {
                title:'NGR流失访谈(1)',
                from:'2024-08-19 15:30',
                to:'2024-08-19 19:30',
                location:'端手游体验式(深圳-D1-0445)',
                hoster:'luceyyang',
                id:1,
            },
            {
                title:'NGR流失访谈(2)',
                from:'2024-08-19 15:30',
                to:'2024-08-19 19:30',
                location:'端手游体验式(深圳-D1-0445)',
                hoster:'luceyyang',
                id:2,
            },
            {
                title:'NGR流失访谈(3)',
                from:'2024-08-19 15:30',
                to:'2024-08-19 19:30',
                location:'端手游体验式(深圳-D1-0445)',
                hoster:'luceyyang',
                id:3,
            }
        ],
        id:4,
        creator:['1.jfif','2.png','3.png','4.png','5.png','6.png'],
        assitant:['1.jfif','2.png','3.png','4.png','5.png','6.png'],
    },
    {
        studio:'天美',
        game:'王者荣耀',
        title:'NGR流失访谈',
        from:'2024-10-11 18:00:00',
        to:'2024-10-11 19:00:00',
        location:'端手游体验式(深圳-D1-0445)',
        state:'Coming',
        remark:'Day6 AM',
        id:5,
        creator:['1.jfif','2.png','3.png','4.png','5.png','6.png'],
        assitant:['1.jfif','2.png','3.png','4.png','5.png','6.png'],

    },
]

export const ObservableData = makeAutoObservable({
      MockData,

      deleteItem(parentId:number,childId?:number) {
        let idx 
        if(!childId) {
            idx = this.MockData.findIndex(it => it.id == parentId)
            if(idx > -1) this.MockData.splice(idx, 1)
            return 
        }

        const parent = this.MockData.find(item => item.id === parentId);
        if (!parent?.data) return;

         idx = parent.data.findIndex(item => item.id === childId);
        if (idx > -1) parent.data.splice(idx, 1); 

      }

})



const StoreContext = createContext<typeof ObservableData | null>(null)

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  return (
    <StoreContext.Provider value={ObservableData}>
      {children}
    </StoreContext.Provider>
  );
}

export default StoreContext
