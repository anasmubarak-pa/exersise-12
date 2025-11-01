function targetSums(arr,target)
{
    let vmap = new Map()
    let returnlist = []
    let seenlist = []
    for(let el of arr)
    {
        let compliment = target-el>0?target-el:el-target
        vmap.set(el,compliment)
    }
    for(el of vmap.keys())
    {
        console.log(vmap.has(vmap.get(el)))
        returnlist.push([el,vmap.get(el)])
        vmap.delete(vmap.get(el))
    }
    console.log(vmap)
    console.log(returnlist)
    return returnlist
}

console.log(targetSums([2,3,5],5))