function getMonthName(months)
{
    const months =[
        "January"
        "Febuary"
        "March"
        "April"
        "May"
        "June"
        "July"
        "August"
        "September"
        "October"
        "November"
        "December"
    ];

    if (month >= 1 && month <=12)
{
    return months[months -1];
}else{
    return "invalid month";
}
}
export{getMonthName};