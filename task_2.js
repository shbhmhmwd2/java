let start = 0, end = 0, contnue_num = 0, break_num = 0;
do {
    start = prompt("enter the start num be care ful must contnue and break num >= start & <= end");
    end = prompt("enter the end num be care ful must contnue and break num >= start & <= end");
    contnue_num = prompt("enter the contnue num be care ful must contnue and break num >= start & <= end");
    break_num = prompt("enter the break num be care ful must contnue and break num >= start & <= end");
} while (start > end)

for (; start <= end; start++) {
    if (start == contnue_num)
        continue;
    if (start == break_num)
        break;
    console.log(start)
}