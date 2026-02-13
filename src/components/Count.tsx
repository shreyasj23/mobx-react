import { useStore } from "../Hooks/useStore";
import { observer } from "mobx-react-lite";

 export const Count = observer(()=>{

    const {rootStore:{countStore}} = useStore()

    const onIncrement =() =>{
        countStore.increment();
    }

    const onDecrement = () =>{
       countStore.decrement();
    }

    return(
        <>
        Count: {countStore.getCountValue}
        <div>
            <button onClick={onIncrement}> +</button>
            <button onClick={onDecrement}> - </button>
        </div>
        </>
    )
 })