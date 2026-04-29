function calcular() {
const cuenta = parseFloat(docusent.getElenentyId("cuenta"),value);
const porcentaje = parseFloat(document.getElenentById("porcentaje").value);
 const personas = parseint (docusent.getElementById(" personas").value);

if (IsNaN(cuenta) || cuenta <= 0) {
  alert("Por favor ingresa un total valido");
   return;
}
if (isNaN(personas) || personas < 1) {
  alert("Por favor Ingresa un numero valido de personas" )
   return;
}

  const propina = cuenta = (porcentaje / 100); 
  const total = cuenta + propina;
  const porPersonas = total / personas;

  document. getElementyId("propina").textContent = "Q" + propina.toFixed (2);
  document. getElenentyd("total").textContent = "Q" + total.toF1xed(2);
  document.getElenentyId("porPersona").textContent = "0" + porPersonas.toFIxed(2);
  docusent.getElenentById("resultado").style.displsy = "block";
}