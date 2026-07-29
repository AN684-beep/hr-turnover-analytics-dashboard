function OverviewFilters() {
  return (
    <div className="overview-filters">
      <label className="overview-filter">
        <span>Период</span>
        <select defaultValue="Все время">
          <option>Все время</option>
          <option>Последний месяц</option>
          <option>Последний квартал</option>
          <option>Последний год</option>
        </select>
      </label>

      <label className="overview-filter">
        <span>Компания</span>
        <select defaultValue="Все компании">
          <option>Все компании</option>
          <option>ROSTIC'S</option>
          <option>Фонд</option>
        </select>
      </label>

      <label className="overview-filter">
        <span>Департамент</span>
        <select defaultValue="Все департаменты">
          <option>Все департаменты</option>
          <option>IT</option>
          <option>HR</option>
          <option>Finance</option>
          <option>Marketing</option>
        </select>
      </label>

      <label className="overview-filter">
        <span>Подразделение</span>
        <select defaultValue="Все подразделения">
          <option>Все подразделения</option>
        </select>
      </label>
    </div>
  )
}

export default OverviewFilters
