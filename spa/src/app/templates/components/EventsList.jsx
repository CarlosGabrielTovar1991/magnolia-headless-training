import { useState, useEffect } from "react";
import { useLocation } from 'react-router-dom';
import { EditorContextService } from '@magnolia/frontend-helpers-base';
import PropTypes from 'prop-types';
import "./EventsList.css";
import { environment } from '../../../environments/environment';
 
const API_ENDPOINT =
  "http://localhost:8080/magnoliaAuthor/.rest/delivery/events/v1";
const IMAGE_BASE = "http://localhost:8080";
 
function getLanguages() {
  return environment.languages;
}
 
function EventsList ({ title }) {
  const [events, setEvents] = useState([]);
  const location = useLocation();
 
  useEffect(() => {
    async function fetchEventsList() {
      var PERSONALIZED_ENDPOINT = API_ENDPOINT;
      const magnoliaContext = EditorContextService.getMagnoliaContext(
        location.pathname,
        environment.appBase,
        getLanguages()
      );
      // eslint-disable-next-line
      var PERSONALIZED_ENDPOINT = API_ENDPOINT + "?lang=" + magnoliaContext.currentLanguage;
      const ageGroup = sessionStorage.getItem('mgnlAgeHeader')!='null'?sessionStorage.getItem('mgnlAgeHeader'):"";
      if(ageGroup){
        PERSONALIZED_ENDPOINT = PERSONALIZED_ENDPOINT + "&ageGroups[like]=%25" + ageGroup + "%25";
      }
      const response = await fetch(PERSONALIZED_ENDPOINT);
      const data = await response.json();
      console.log(PERSONALIZED_ENDPOINT);
      console.log(data);
      setEvents(data.results);
    }
    fetchEventsList();
  }, [location.pathname]);
 
  return (
    <div className="events-list">
      <h1 className="events-list-title">{title}</h1>
      {events.length > 0 ? (
        <div className="events-list-cards">
          {events.map((event, index) => (
            <div className="card" key={index}>
              <img
                src={IMAGE_BASE + event.imageLink.renditions["480"].link}
                className="card-img-top"
                alt="..."
              />
              <div className="card-body">
                <h5 className="card-title">{event.name}</h5>
                <div className="card-text" dangerouslySetInnerHTML={{ __html: event.description }} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <h2>No Events found</h2>
      )}
    </div>
  );
};
 
EventsList.propTypes = {
  title: PropTypes.string,
};
 
export default EventsList;