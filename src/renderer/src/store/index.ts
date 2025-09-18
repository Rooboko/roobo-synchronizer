import { defineStore } from "pinia";

export const useStroe = defineStore('storeId',{
    state:()=>{
        return {
            max:200,
        }
    },
    getters:{},
    actions:{},
})