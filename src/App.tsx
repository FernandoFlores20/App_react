import { useEffect } from 'react';

function App() {
	useEffect(() => {
		// Aquí están tus 3 console.log solicitados:
		console.log('[LOG]: La aplicación se ha inicializado correctamente.');
		console.info('[INFO]: El entorno actual es de desarrollo/prueba.');
		console.error(
			'[ERROR]: Este es un error simulado para la prueba de consola.',
		);
	}, []); // Este arreglo vacío hace que corran una sola vez al cargar la página

	return (
		<div
			style={{
				padding: '40px',
				fontFamily: 'sans-serif',
				textAlign: 'center',
				backgroundColor: '#f0f2f5',
				height: '100vh',
			}}
		>
			<h1>Página React Ultra Sencilla</h1>
			<p>
				Abre la consola del navegador (Presiona <b>F12</b> o clic derecho
				Inspeccionar) para ver los logs.
			</p>
		</div>
	);
}

export default App;
