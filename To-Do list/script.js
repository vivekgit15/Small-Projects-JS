

document.querySelector("#push").onclick = function(){

    // Adding validation to check if input is empty

    if(document.querySelector('#newtask input').value.length == 0){
        alert("Please enter a task");
    }

    // Adding a new task to the list

    else{
      const vivek = document.querySelector("#tasks").innerHTML += `

        <div class="task">
            <span id="taskname">
                ${document.querySelector('#newtask input').value}
            </span>
            <button class="delete">
            <i class="ri-delete-bin-line"></i>
            </button>
        </div> 
        `;

        

            
        // Deleting a task from the list
        var current_tasks = document.querySelectorAll(".delete");
        for(var i = 0; i < current_tasks.length; i++){
            current_tasks[i].onclick = function(){
                this.parentNode.remove();
            }
        }

        //Crossing out a task when completed
        var tasks = document.querySelectorAll("#taskname");
        for(var i = 0; i < tasks.length; i++){
            tasks[i].onclick = function(){
                this.classList.toggle("completed");
            }
        }

            // Clearing the input field after adding a task

            document.querySelector('#newtask input').value = "";
        
    }
}