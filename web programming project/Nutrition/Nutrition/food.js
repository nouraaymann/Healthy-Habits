var formLabels= document.getElementsByTagName("label");

function validation() {
  	var Valid=true;

	var name = document.regForm.name.value;
		if(name == ""){
			formLabels[0].innerHTML = "Name: *[required]";
			formLabels[0].style.color = "blue";
			Valid=false;   
		}
	else if(!isNaN(name)){
			formLabels[0].innerHTML = "Name: *[enter text only]";
			formLabels[0].style.color = "blue";
			Valid=false; 
		}
		else {
			formLabels[0].innerHTML = "Name:";
			formLabels[0].style.color = "black";
			Valid= (Valid) ? true : false;
		}
		var age = document.regForm.age.value;
		if(age == ""){
			formLabels[1].innerHTML = "Age: *[required]";
			formLabels[1].style.color = "blue";
			Valid=false;   
		}
		else if(age < 0 || age > 100){
			formLabels[1].innerHTML = "Age: *[must be between 0 & 100]";
			formLabels[1].style.color = "blue";
			valid=false;   
		}
		else {
			formLabels[1].innerHTML = "Age:";
			formLabels[1].style.color = "black";
			valid= (valid) ? true : false;
		}
		var email = document.regForm.email.value;
		var re =/^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
		if(email == ""){
			formLabels[2].innerHTML = "Email: *[required]";
			formLabels[2].style.color = "blue";
			valid=false;   
		}
		else if(! re.test(email)){
			formLabels[2].innerHTML = "Email: *[Incorrect email]";
			formLabels[2].style.color = "blue";
			valid=false; 
		}
			else {
			formLabels[2].innerHTML="Email:";
			formLabels[2].style.color = "black";
			valid= (valid) ? true : false;
		}
		var weight = document.regForm.weight.value;
		if(weight == ""){
			formLabels[3].innerHTML = "Weight: *[required]";
			formLabels[3].style.color = "blue";
			Valid=false;   
		}
		else if(weight < 0 || weight > 200){
			formLabels[3].innerHTML = "Weight: *[Enter correct weight]";
			formLabels[3].style.color = "blue";
			valid=false;   
		}
		else {
			formLabels[3].innerHTML = "Weight:";
			formLabels[3].style.color = "black";
			valid= (valid) ? true : false;
		}
		var height = document.regForm.height.value;
		if(height == ""){
			formLabels[4].innerHTML = "Height: *[required]";
			formLabels[4].style.color = "blue";
			Valid=false;   
		}
		else if(height < 0 || height > 300){
			formLabels[4].innerHTML = "Height: *[Enter correct height]";
			formLabels[4].style.color = "blue";
			valid=false;   
		}
		else {
			formLabels[4].innerHTML = "Height:";
			formLabels[4].style.color = "black";
			valid= (valid) ? true : false;
		}
return Valid;
}
	function clear2(){
		var myLabels = new Array();
		myLabels[0] = "Name: *";
		myLabels[1] = "Age: *";
		myLabels[2] = "Email: *";
		myLabels[3] = "Weight: *";
		myLabels[4] = "Height: *";
	
		for(var i=0; i< myLabels.length; i++){
		formLabels[i].innerHTML = myLabels[i];
		formLabels[i].style.color = "black";
		}
	}
	
	
	
