function sendEmail() { 
          let rnum = Math.floor(Math.random() * 99999) + 10000;
          
          document.cookie = "number=" + rnum;
          
          const email = document.getElementById('email').value;
          
          let emailtext = "mail";

          emailtext = readTextFile("email.html");

          emailtext = emailtext.replace("_user_code_", rnum);
          
          
          Email.send({ 
            Host: "smtp.elasticemail.com", 
            Username : "fstestr@outlook.com", 
            Password : "4628B26F39B169C801A36C1BF2BE4F426EF5", 
            To : email, 
            From : "fstestr@outlook.com", 
            Subject : "FiDown Verification", 
            Body : emailtext
          }).then(        
              window.location.href = "/verify.html"
              
          );
        }

function getit()
        { 
          let rnum2 = getCookie('number');
          
          const code = document.getElementById('code').value;
      
          if (code == rnum2)
          {
            document.cookie = "verification=verified";
            window.location.href = "verified.html";
          }  
          else
          {
            document.body.style.backgroundColor = "red";
             setTimeout(() => document.body.style.backgroundColor = "black", 500);
          }    
        }


function readTextFile(file)
{
    var rawFile = new XMLHttpRequest();

    var allText = "not readed";  
    rawFile.open("GET", file, false);
    rawFile.onreadystatechange = function ()
    {
        if(rawFile.readyState === 4)
        {
            if(rawFile.status === 200 || rawFile.status == 0)
            {
                allText = rawFile.responseText;
                
            }
        }
    }
    rawFile.send(null);
    return allText;
}

function getCookie(cname) 
{
  let name = cname + "=";
  let ca = document.cookie.split(';');
  for(let i = 0; i < ca.length; i++) 
  {  
    let c = ca[i];
    while (c.charAt(0) == ' ') 
    {
      c = c.substring(1);
    }
    
    if (c.indexOf(name) == 0) 
    {
      return c.substring(name.length, c.length);
    }
  }
  return "";
}

function verifiedcontrol()
        { 
          let veri = getCookie('verification')
      
          if (veri == "verified")
          {
            window.location.href = "verified.html";
          }     
        }

function acok()
  {
    document.cookie = "check=accepted";
      
    var x = document.getElementById("footer");
    if (x.style.display === "none") 
    {
        x.style.display = "block";
    } 
    else
    {
        x.style.display = "none";
    }

  }

function checkcookie()
   { 
      let checkcook = getCookie('check');
      
      if (checkcook == "accepted")
      {
          acok();
      }     
   }
function call2fun() {
checkcookie();
verifiedcontrol();
}
function exit() {
close();
}

function download(filename, text) {
  const name = document.getElementById('name').value;
  const cont = document.getElementById('content').value;
  
  var element = document.createElement('a');
  element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
  element.setAttribute('download', filename);

  element.style.display = 'none';
  document.body.appendChild(element);

  element.click();

  document.body.removeChild(element);
}

function dnow() {
  const name = document.getElementById('name').value;
  const cont = document.getElementById('content').value;
  const form = document.getElementById('format').value;
  
  download(name + form,cont);
}

