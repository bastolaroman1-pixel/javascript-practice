let ages = [23, 45, 65, 89]

let oldAges = ages.filter(ages => ages >= 60)

console.log(oldAges)
console.log(ages)


let doubleAges = ages.map(ages => ages * 2)
console.log(doubleAges)


// reduce

const sum = ages.reduce((total, current) => total + current, 0)

console.log(sum)
console.log(ages)

//find 

const users=[
    {id:1,name:"alice"},
    {id:2,name:"alia"},
    {id:3,name:"ram"}]

    const user=users.find(u=>u.id==1)
    console.log(user)

    //foreach

    const colors=["red","green","yellow"]

    colors.forEach(color=>console.log("color",color))