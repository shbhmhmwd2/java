let array = [], corse = '';
while (corse != 'break') {
    corse = prompt("enter corse name (enter break if you need to stop)");
    if (array.includes(corse))
        alert("the corse is in the array");
    else if( corse != 'break')
        array.push(corse);
}
alert(array);