var formLabels  = document.getElementsByTagName("label");

function validation(){
	var valid = true;
	
		var name = document.formFinal.name.value; //formFinal is the form's name
		if(name == ""){
			formLabels[0].innerHTML = "Name: *[required]";
			formLabels[0].style.color = "red";
			Valid=false;   
		}
		else if((!isNaN(name)){
			formLabels[0].innerHTML = "Name: *[enter text only]";
			formLabels[0].style.color = "blue";
			Valid=false; 
		}