let array = [], names = '';
while (names != 'break') {
    names = prompt(" name (enter break if you need to stop)");
    if (array.includes(names))
        alert("the name is in the array");
    else if( names != 'break')
        array.push(names);
}
alert(array);