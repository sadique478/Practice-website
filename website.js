
function searchGoogle(){
    const word = document.getElementById('srch').value;
    const enquery = encodeURIComponent(word);
    const googlesearch = 'https://www.google.com/search?q=' + enquery;
    window.open(googlesearch);
}

function movie(){
    const web = '';
    open(web);
}

function fb(){
    const fbb = 'https://facebook.com';
    open(fbb);
}
function twitter(){
    const twt = 'https://x.com';
    open(twt);
}
function gmail(){
    const gm = 'https://accounts.google.com/v3/signin/accountchooser?continue=https%3A%2F%2Fmail.google.com%2Fmail%2F&ec=asw-gmail-globalnav-signin&flowEntry=AccountChooser&flowName=GlifWebSignIn&service=mail&dsh=S-1811491308%3A1767606569755061';
    open(gm);
}


    function searchEMail(){
        const emailID = document.getElementById('idd').value;
        const encode = encodeURIComponent(emailID);
        const emailsearch = 'https://accounts.google.com/v3/signin/identifier?continue=https%3A%2F%2Fmail.google.com%2Fmail%2Fu%2F0%2F&dsh=S-1492673492%3A1767710755026078&emr=1&followup=https%3A%2F%2Fmail.google.com%2Fmail%2Fu%2F0%2F&ifkv=Ac2yZaXmCSOVJ1Q28Ydak-W2IOttTzAWT8Q2I3qkAmf0p38z24A1GKIZzJX-nQ56Nlwk4Mpe-9VR&osid=1&passive=1209600&service=mail&flowName=GlifWebSignIn&flowEntry=ServiceLogin' + encode;
        window.open(emailsearch);
    }

    