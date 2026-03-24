function heat_index() {
    let temp = (document.getElementById('degree').value);
    let humidity = (document.getElementById('humid').value);

    let index = temp + (0.33 * humidity) - 4;

    // if (index <= 27){
    //      document.getElementById('display1').innerHTML = 'Comfortable/Cool';
    // }
    
    // else if (index >= 28 && index <= 32){
    //     document.getElementById('display1').innerHTML = 'Warm';
    // }

    // else if (index >= 33 && index <= 37){
    //     document.getElementById('display1').innerHTML = 'Hot';
    // }

    // else if (index >= 38 && index <= 41){
    //     document.getElementById('display1').innerHTML = 'Very Hot/Caution';   
    // }
    
    // else if (index >= 42){
    //     document.getElementById('display1').innerHTML = 'Extreme Heat/Danger';
    // }

    if (index >= 42){
        document.getElementById('display1').innerHTML = 'Extreme Heat/Danger';
    }

    else if (index >= 38 && index <= 41){
        document.getElementById('display1').innerHTML = 'Very Hot/Caution';   
    }

    else if (index >= 33 && index <= 37){
        document.getElementById('display1').innerHTML = 'Hot';
    }

    else if (index >= 28 && index <= 32){
        document.getElementById('display1').innerHTML = 'Warm';
    }

    else if (index <= 27){
         document.getElementById('display1').innerHTML = 'Comfortable/Cool';
    }

}