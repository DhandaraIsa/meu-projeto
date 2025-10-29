// scripts.js
document.addEventListener('DOMContentLoaded', () => {
  // form autofill/validation demonstration
  const form = document.querySelector('#cadForm');
  if(form){
    form.addEventListener('submit', (e) => {
      // browser will run native validation; this handler shows a final check
      if(!form.checkValidity()){
        // allow browser to show native errors
        e.preventDefault();
        e.stopPropagation();
        form.classList.add('was-validated');
        return false;
      }
      // here you could send data via fetch or show a success message
      e.preventDefault();
      alert('Formulário válido — pronto para enviar (exemplo).');
    });
  }

  // Input masks for CPF, telefone e CEP (simples e sem dependências)
  const mask = (el, type) => {
    let v = el.value.replace(/\D/g,'');
    if(type === 'cpf'){
      if(v.length > 11) v = v.slice(0,11);
      v = v.replace(/(\d{3})(\d)/,'$1.$2');
      v = v.replace(/(\d{3})(\d)/,'$1.$2');
      v = v.replace(/(\d{3})(\d{1,2})$/,'$1-$2');
    } else if(type === 'phone'){
      // aceita DDD + 8/9 dígitos
      if(v.length > 11) v = v.slice(0,11);
      v = v.replace(/^(\d{2})(\d)/,'($1) $2');
      v = v.replace(/(\d{5})(\d{4})$/,'$1-$2');
    } else if(type === 'cep'){
      if(v.length > 8) v = v.slice(0,8);
      v = v.replace(/(\d{5})(\d{3})/,'$1-$2');
    }
    el.value = v;
  }

  document.querySelectorAll('[data-mask]').forEach(el=>{
    const type = el.dataset.mask;
    el.addEventListener('input', ()=> mask(el,type));
    el.addEventListener('blur', ()=> mask(el,type));
  });

  // auto uppercase for state codes
  document.querySelectorAll('[data-uppercase]').forEach(el=>{
    el.addEventListener('input', ()=> el.value = el.value.toUpperCase());
  });
});
