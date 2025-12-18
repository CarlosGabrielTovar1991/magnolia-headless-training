export async function fetchPageContent(magnoliaContext, pageBase) {
  const config = {headers: {}};
  // Check should fetch personalized content
  // const isPersonalizationPage = sessionStorage.getItem(`personalized_${path.replace(/\//g, '_')}`);
  const ageHeader = sessionStorage.getItem('mgnlAgeHeader');
  if (ageHeader && !magnoliaContext.isMagnolia) {
    config.headers['X-Mgnl-Age'] = ageHeader;
  }

  const pagesRes = await fetch(
    pageBase + magnoliaContext.nodePath + magnoliaContext.search, config
  );
  return await pagesRes.json();
}

export async function fetchEvent(nodeName, navBase) {
  const eventRes = await fetch(navBase + nodeName + '/.rest/delivery/events/v1');
  return await eventRes.json();
}

export async function fetchPageNav(nodeName, navBase) {
  const pageNavRes = await fetch(navBase + nodeName);
  return await pageNavRes.json();
}

export async function fetchTemplateAnnotations(
  magnoliaContext,
  templateAnnotationsBase
) {
  if (magnoliaContext.isMagnolia) {
    const templateAnnotationsRes = await fetch(
      templateAnnotationsBase +
        magnoliaContext.nodePath +
        magnoliaContext.search
    );
    return await templateAnnotationsRes.json();
  }
}
