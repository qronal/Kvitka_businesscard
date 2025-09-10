        function saveContact() {
            const contactInfo = `BEGIN:VCARD
VERSION:3.0
FN:Квитка Татьяна
TEL;TYPE=CELL:+79039886008
END:VCARD`;

            const blob = new Blob([contactInfo], { type: 'text/vcard' });
            const url = URL.createObjectURL(blob);

            const a = document.createElement('a');
            a.href = url;
            a.download = 'tatyana_kvitka.vcf';
            document.body.appendChild(a);
            a.click();

            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }

        


        function qrshow(){
            document.querySelector(".qrcode").style.cssText += "display:flex"
            document.querySelector(".qrclose").style.cssText += "display:block"
            document.querySelector(".qropen").style.cssText += "display:none"
            document.querySelector(".maincontent").style.cssText += "display:none"    
        }

        function qrhide(){
            document.querySelector(".qrcode").style.cssText += "display:none"
            document.querySelector(".qrclose").style.cssText += "display:none"
            document.querySelector(".qropen").style.cssText += "display:block"
            document.querySelector(".maincontent").style.cssText += "display:block" 
        }



        document.querySelector('.save-button').addEventListener('click', saveContact);
        document.querySelector('.qropen').addEventListener('click', qrshow);
        document.querySelector('.qrclose').addEventListener('click', qrhide);
        document.querySelector('.copylink').addEventListener('click', e => {
            navigator.clipboard.writeText("Hi! I'm copied by button")
                .then(() => console.log("Done!"))
                .catch(err => console.error(err))
            })

            
/* 
window.onload = function() { document.querySelector('a[href*="tiiny"]').parentElement.remove() };  
 */