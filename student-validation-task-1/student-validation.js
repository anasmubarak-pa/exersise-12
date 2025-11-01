let nameField = document.getElementById('name')
let ageField = document.getElementById('age')
let addressField = document.getElementById('address')
let genderField = document.getElementById('gender')
let examState = document.getElementsByName('pass-state')
let result
let favSubj = document.getElementsByName('fav-subj')
let favList = []
let clear = document.getElementById('clear')
let submit = document.getElementById('submit')
let warningarea = document.getElementsByClassName('warning-text')[0] 
let prevlist = document.getElementsByClassName('prev-list')[0] 
let textArea = document.getElementsByClassName('text-area')[0] 
let nameAfter = document.getElementById('name-after')
let ageAfter = document.getElementById('age-after')
let addressAfter= document.getElementById('address-after')
let subjList = {
    'Maths':0,
    'English':0,
    'Science':0,
    'Malayalam':0
}

// console.log('name',nameField)
// console.log(examState)

function updateButton()
{
    console.log(nameStatus,ageStatus,addressStatus,examStatus,subjStatus)
    if(nameStatus||ageStatus||addressStatus||examStatus||subjStatus)
    {
        clear.classList.remove('hidden')
    }
    else
    {
        clear.classList.add('hidden')
    }
}

let nameStatus = 0
let ageStatus = 1
let addressStatus = 0
let examStatus = 0
let subjStatus = 0


let mathState = 0
let englishState = 0
let scienceState = 0
let malayalamState = 0

nameField.addEventListener('input',(e)=>{
    // console.log(e)
    nameStatus = e.target.value?1:0
    // console.log(nameStatus)
    updateButton()
})

ageField.addEventListener('input',(e)=>{
    if(e.data=='e'||e.data=='-')
    {
        e.target.value = e.target.value.replace('e','')
    }
    if(e.target.value.length>2)
    {
        // console.log('value exceeded')
        e.target.value = e.target.value.slice(0,2)
    }
    if(Number(e.target.value)>30)
    {
        e.target.value=30
    }
    // console.log(typeof Number(e.target.value))
    // console.log(Number(e.target.value))
    ageStatus = e.target.value?1:0
    updateButton()
})

addressField.addEventListener('input',(e)=>{
    addressStatus = e.target.value?1:0
    updateButton()
})

genderField.addEventListener('change',(e)=>{
    console.log('gender',genderField.value)
})

examState.forEach((el)=>el.addEventListener('change',(e)=>{
    examStatus = e.target.value?1:0
    updateButton()
    result = e.target.value
    // console.log('c',e.target.value,examStatus)
}))

favSubj.forEach((el)=>el.addEventListener('change',(e)=>{
    subjList[e.target.value] = Number(subjList[e.target.value])==0?'1':'0'
    console.log(subjList[e.target.value])
    if(Number(subjList[e.target.value]))
    {
        subjStatus++
    }
    else{
        console.log('minus')
        subjStatus--
        console.log('subjs',subjStatus)
        // .splice(find((e)=>e=='a'),1)
    }
    console.log(subjList)
    updateButton()
    // console.log('c',e.target.value,subjStatus)
}))

function validate()
{
    console.log(nameStatus,ageStatus,addressStatus,examStatus,subjStatus)
    if(!(nameStatus&&ageStatus&&addressStatus&&examStatus&&subjStatus))
    {
        console.log('something is empty')
        warningarea.innerHTML='Please fill all fields'
    }
    else
    {
        console.log('saving...')
        let favList = []
        for(let subject in subjList)
        {
            if(subjList[subject]=='1')
            {
                // console.log(subject)
                favList.push(subject)
            }
        }
        let currentEntry = {
            studentName:nameField.value,
            age:ageField.value,
            address:addressField.value,
            gender:genderField.value,
            examResult:result,
            favorites:favList
        }
        if(localStorage.getItem('studentdetails'))
        {
            JSON.parse(localStorage.getItem(studentdetails)).push(currentEntry)
        }
        else
        {
            localStorage.setItem('studentdetails',JSON.stringify([currentEntry]))
        }
    }
}

function fetchData(){
    console.log('fetching...')
if(localStorage.getItem('studentdetails'))
{
    let list = JSON.parse(localStorage.getItem('studentdetails'))
    let i = 0
    list.forEach((entry)=>{
        console.log(entry)
        let li = document.createElement('li')
        li.innerText='student entry'+i
        li.addEventListener('click',(e)=>{
            console.log(entry)
            textArea.innerText = `Name:-${entry.studentName}\n
                                    Age:-${entry.age}\n
                                    Address:-${entry.address}\n
                                    Gender:-${entry.gender}\n
                                    Exam Passed:-${entry.examResult}\n
                                    Favourites:-${entry.favorites}\n`
        })
        i++
        prevlist.append(li)
    })
}}

fetchData()

nameField.addEventListener('focusout',(e)=>{
    if(!e.target.value)
    {
        nameAfter.innerText = 'field cannot be empty'
        console.log('field cannot be empty')
    }else{
        nameAfter.innerText = ''
    }
})

ageField.addEventListener('focusout',(e)=>{
    if(!e.target.value)
    {
        ageAfter.innerText = 'field cannot be empty'
        console.log('field cannot be empty')
    }else{
        ageAfter.innerText = ''
    }
})

addressField.addEventListener('focusout',(e)=>{
    if(!e.target.value)
    {
        addressAfter.innerText = 'field cannot be empty'
        console.log('field cannot be empty')
    }
    else{
        addressAfter.innerText = ''
    }
})