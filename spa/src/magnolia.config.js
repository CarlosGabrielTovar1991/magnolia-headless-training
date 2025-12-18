import AgeFormComponent from './app/templates/components/AgeForm'
import EventsListComponent from './app/templates/components/EventsList'
import ListingPage from './app/templates/pages/Listing';
import Basic from './app/templates/pages/Basic';

import List from './app/templates/components/List';
import ListItem from './app/templates/components/ListItem';
import Text from './app/templates/components/Text';
import TextImage from './app/templates/components/TextImage';

const config = {
  componentMappings: {
    'spa-lm:pages/basic': Basic,
    "spa-lm:pages/listing": ListingPage,

    'spa-lm:components/text': Text,
    'spa-lm:components/textImage': TextImage,
    'spa-lm:components/list': List,
    'spa-lm:components/listItem': ListItem,
    "spa-lm:components/eventsList": EventsListComponent,
    "spa-lm:components/ageForm": AgeFormComponent
  },
};

export default config;
