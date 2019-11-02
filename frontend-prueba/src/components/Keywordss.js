import React from 'react'
import './styles/Keywords.css'
import Words from './Words' 

const Keywordss = ({onClick,keyword}) =>(//hkajhksdjhf
	<div className="content-keywords position-fixed">
		<h6 className="text-center">Palabras Claves</h6>
		{
			keyword.map((word, index) => {
				return(
					<Words
						key={index}
						index={index}
						word={word}
						onClick={onClick}
					/>
				)
			})
		}
		<button type="button" className="btn btn-link btn-block" onClick={() => onClick(-1)}>Limpiar</button>
	</div>
)

export default Keywordss