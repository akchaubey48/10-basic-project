let clk = document.querySelector("#clk");

clk.addEventListener("click", () => {
    document.querySelector('.card').style.display = 'block';
    clk.style.display = 'none';
});

document.querySelector('.last button:last-child').addEventListener("click", () => {
    let confirmed = window.confirm("Are you sure?");
    
    if(confirmed){
        document.querySelector('.card').style.display = 'none';
        clk.style.display = 'block';          // button wapas dikha do
        clk.textContent = 'Account Deleted';  // text change karo
        
    }
});