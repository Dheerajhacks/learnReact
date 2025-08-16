
export default function List(props){
    
    const category = props.category
    const itemList = props.items;

    itemList.sort()

    // const lowCalFruit = 

    const listItems = itemList.map((fruit) =><li key={fruit.id}><b>{fruit.name}</b>: {fruit.cal}</li>)
    
    return <>
    <h2>{category}</h2>
    <ol>{listItems}</ol>
    </>
}