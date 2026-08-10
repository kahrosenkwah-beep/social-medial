fileInput.addEeventListener('change',
    function(e) { 
        const file = e.target.file[0];
        if (file) {
      const  Reader = new FileReader();
        reader.onload = function(event) {
            const newCirle =
            document.createElement('div');
            newCirle.className = 'circle';
            newCirle.innerHTML = Image.scr=
              
            {event.target.result}

            document.getElementById('avatarGrid').a ppendchild(newCircle);
}
reader.readAsCircleDataURL(FILE);
}
    });
    

