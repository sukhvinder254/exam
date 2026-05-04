const likeBtn = document.createElement('button');

likeBtn.textContent = ' Like';
likeBtn.id = 'dynamicLikeBtn';


Object.assign(likeBtn.style, {
    padding: '10px 20px',
    fontSize: '16px',
    cursor: 'pointer',
    backgroundColor: '#ffffff',
    color: '#ff4b2b',
    border: '2px solid #ff4b2b',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
    fontWeight: 'bold'
});


document.body.appendChild(likeBtn);

likeBtn.addEventListener('click', () => {
    const msg = "Post liked! ";


    alert(msg);

    
    console.log("System Log: " + msg);

   
    
});


