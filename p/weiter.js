// Zwischenseite: Messenger zeigen hier einen Umschlag als Vorschau, der Browser geht sofort weiter
location.replace('../' + (location.hash.length > 9 ? '#k=' + location.hash.slice(1) : ''));
