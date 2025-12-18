import PropTypes from 'prop-types';
import { EditableArea, EditableComponent } from '@magnolia/react-editor';

import Footer from '../fragments/Footer';

const Listing = ({ main, special, footer, title }) => {

  const renderSpecial = ({ content }) => {
  return (
    <div>
      <div className='text-center py-6'>
        <p>Congratulations! You just create a customView.</p>
      </div>
      <div className='col-span-2'>
        {content['@nodes'].map((node) => (
          <EditableComponent
            key={content[node]['@id']}
            content={content[node]}
          />
        ))}
      </div>
    </div>
  );
};

  return (
    <div className='flex flex-col justify-between min-h-[calc(100vh-5rem)]'>
      <h1>{title}</h1>

      {special && <EditableArea className='Special' content={special} customView={renderSpecial} />}

      {main && <EditableArea className='Area' content={main} />}

      {footer && <EditableArea content={footer} customView={Footer} />}
    </div>
  );
};

Listing.propTypes = {
  main: PropTypes.object,
  special: PropTypes.object,
  footer: PropTypes.object,
  title: PropTypes.string,
  metadata: PropTypes.object,
};

export default Listing;
