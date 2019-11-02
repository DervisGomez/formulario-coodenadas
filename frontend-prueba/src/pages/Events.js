import React from 'react'
import Search from '../components/Search'
import EventsList from '../components/EventsList'
import Keywordss from '../components/Keywordss'

const Events = ({onClick,keyword,onChange,search,onKeyDown,data}) => (
	<>
		<Keywordss
			onClick={onClick}
			keyword={keyword}
		/>
		<Search
			onChange={onChange}
			search={search}
			onKeyDown={onKeyDown}
		/>
		<EventsList
			data={data}
		/>
	</>
)

export default Events