(function(){
  const siteUrl = '//127.0.0.1:8000/';
  const styleUrl = siteUrl + 'static/css/bookmarklet.css';
  const minWidth = 150;
  const minHeight = 150;

  // load CSS if it doesn't already exist
  if (!document.querySelector(`link[href^="${siteUrl}static/css/bookmarklet.css"]`)) {
    var head = document.getElementsByTagName('head')[0];
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.type = 'text/css';
    link.href = styleUrl + '?r=' + Math.floor(Math.random()*9999999999999999);
    head.appendChild(link);
  }

  // load HTML if it doesn't already exist
  var body = document.getElementsByTagName('body')[0];
  if (!document.getElementById('bookmarklet')) {
    var boxHtml = `
      <div id="bookmarklet">
        <a href="#" id="close">&times;</a>
        <h1>Select an image to bookmark:</h1>
        <div class="images"></div>
      </div>`;
    body.insertAdjacentHTML('beforeend', boxHtml);
  }

  window.bookmarkletLaunch = function() {
    var bookmarklet = document.getElementById('bookmarklet');
    if (!bookmarklet) return; // Failsafe

    var imagesFound = bookmarklet.querySelector('.images');
    // clear images found
    imagesFound.innerHTML = '';
    // display bookmarklet
    bookmarklet.style.display = 'block';
    // close event
    bookmarklet.querySelector('#close')
               .addEventListener('click', function(e){
                 e.preventDefault();
                 bookmarklet.style.display = 'none';
               });

    // find images in the DOM with the minimum dimensions
    var images = document.querySelectorAll('img');
    images.forEach(image => {
      if(image.naturalWidth >= minWidth && image.naturalHeight >= minHeight)
      {
        var imageFound = document.createElement('img');
        imageFound.src = image.src;
        imagesFound.append(imageFound);
      }
    })

    // select image event
    imagesFound.querySelectorAll('img').forEach(image => {
      image.addEventListener('click', function(event){
        var imageSelected = event.target;
        bookmarklet.style.display = 'none';
        window.open(siteUrl + 'images/create/?url='
                    + encodeURIComponent(imageSelected.src)
                    + '&title='
                    + encodeURIComponent(document.title),
                    '_blank');
      })
    })
  }

  // launch the bookmkarklet
  window.bookmarkletLaunch();
})();
