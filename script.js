var taskText = document.querySelector('.container .input-field input')
var btnEle = document.querySelector('.container .input-field button')
var listItems = document.querySelector('.container .list-items')
var taskList = []

btnEle.addEventListener('click',()=>{
    if(taskText.value ===''){
        alert('add task here')
    return
    }
    taskList.push(taskText.value)
    addToList()
    taskText.value = ''
})

function addToList(){
    listItems.innerHTML =''
    if(taskList.length === 0){
        var pEle = document.createElement("p")
        pEle.classList.add('disabled')
        pEle.innerHTML='No task is added'
        listItems.appendChild(pEle)
    }else{
        for (let i=0;i<taskList.length;i++){
            let taskEle = document.createElement('div')
            taskEle.classList.add('task')

            let taskDetails = document.createElement('div')

            taskDetails.classList.add('task-details')
            let checkIcon = document.createElement('i')
            checkIcon.classList.add('fa-regular')
            checkIcon.classList.add('fa-circle')
            checkIcon.setAttribute('title','Mark Completed')

            checkIcon.addEventListener('click',()=>{
                if(checkIcon.classList.contains('fa-circle')){
                checkIcon.classList.remove('fa-circle')
                checkIcon.classList.add('fa-circle-check')
                taskEle.classList.add('checked')
                checkIcon.setAttribute('title','Mark Incompleted')
            }else if(checkIcon.classList.contains('fa-circle-check')){
                checkIcon.classList.remove('fa-circle-check')
                checkIcon.classList.add('fa-circle')
                taskEle.classList.remove('checked')
                checkIcon.setAttribute('title','Mark Completed')
            }
            })
        
            taskDetails.appendChild(checkIcon)

            let pEle = document.createElement('p')
            pEle.innerHTML = taskList[i]

            taskDetails.appendChild(pEle)

            taskEle.appendChild(taskDetails)

            let deleteIcon = document.createElement('i')
            deleteIcon.classList.add('fa-solid')
            deleteIcon.classList.add('fa-trash')
            deleteIcon.setAttribute('title','Delete Task')

            deleteIcon.addEventListener('click',()=>{
                taskEle.remove()
            })

            taskEle.appendChild(deleteIcon)

            listItems.appendChild(taskEle)

        }
    }
}
addToList()