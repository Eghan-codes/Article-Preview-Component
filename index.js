const shareBtn = document.getElementById('share-btn')
const footer = document.querySelector('#footer')
const blogLinks = document.getElementById('blog-links')

let html = ''
shareBtn.addEventListener('click', function(){
    html += `
        <div class = 'social-links'>
            <p>SHARE</p>
            <img src = 'images/icon-facebook.svg' alt = 'facebook icon'>
            <img src = 'images/icon-twitter.svg' alt = 'twitter icon'>
            <img src = 'images/icon-pinterest.svg' alt = 'pinterest icon'>
            <img class="share-btn" id="share-btn" src="images/icon-share.svg" alt="a share icon">
        </div>
    `
    // blogLinks.style.display = 'none'
    blogLinks.classList.add('active')
    footer.innerHTML = html
    footer.classList.add('triangle')
    // footer.style.display = 'flex'
})