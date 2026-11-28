import { useCallback, useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase.js";

const categories = [
  { docIndex: 10, detailIndexes: [12, 3, 15, 18] },
  { docIndex: 13, detailIndexes: [6, 14, 9, 19] },
  { docIndex: 17, detailIndexes: [5, 8, 4, 1] },
  { docIndex: 16, detailIndexes: [7, 0, 2, 11] },
];

const defaultButtons = [
  "People in and Around the Ring",
  "San'yaku",
  "Tournament Venues",
  "Trophies and Prizes",
];

// renders html that was stored in a string in firestore
function HtmlField({ html }) {
  if (!html) return null;

  return (
    <div
      className="topic-html"
      dangerouslySetInnerHTML={{
        __html: html,
      }}
    />
  );
}

export default function TwoStep() {
  const [documents, setDocuments] = useState([]);
  const [categoryIndex, setCategoryIndex] = useState(null);
  const [detailIndex, setDetailIndex] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { setTitle, setHeaderBack } = useOutletContext();

  // fetch documents from firestore
  useEffect(() => {
    let active = true;

    getDocs(collection(db, "data"))
      .then((snapshot) => {
        if (active) {
          // Keeps the existing document-index mapping.
          setDocuments(snapshot.docs.map((doc) => doc.data()));
        }
      })
      .catch(() => {
        if (active) {
          setError("Could not load the topic content. Please try again later.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  // get category documents
  const category =
    categoryIndex === null
      ? null
      : documents[categories[categoryIndex]?.docIndex];

  // get detail documents
  const detail =
    categoryIndex === null || detailIndex === null
      ? null
      : documents[categories[categoryIndex]?.detailIndexes[detailIndex]];
  
  // change heading and title based on the category or detail page
  const sectionTitle = detail?.header ?? category?.header ?? "In-Depth Sumo Topics";

  useEffect(() => {
    setTitle(sectionTitle);
  }, [sectionTitle, setTitle]);

  // handle back button click
  const goBack = useCallback(() => {
    if (detailIndex !== null) {
      setDetailIndex(null);
    } else {
      setCategoryIndex(null);
    }
  }, [detailIndex]);

  useEffect(() => {
    const hasSelection = categoryIndex !== null;

    setHeaderBack(() => (hasSelection ? goBack : null));

    return () => setHeaderBack(null);
  }, [categoryIndex, goBack, setHeaderBack]);

  // display loading message if loading
  if (loading) {
    return <main><p>Loading topics…</p></main>;
  }

  // display error message if there's an error
  if (error) {
    return <main><p role="alert">{error}</p></main>;
  }

  // renders the detail page depending on which one is being viewed
  if (detail) {
    if(detail.header != "Main Prizes/Once a Year Trophies" && detail.header != "Diplomatic Trophies" && detail.header != "Governmental Trophies" && detail.header != "Press and Businesses Trophies"){
      return (
        <main>
          <HtmlField html={detail.img1} />
          <HtmlField html={detail.header2} />
          <HtmlField html={detail.p} />
          <HtmlField html={detail.img_container} />
        </main>
      );
    }else if(detail.header == "Main Prizes/Once a Year Trophies"){
      return (
        <main>
          <HtmlField html={detail.img1} />
          <HtmlField html={detail.header2} />
          <HtmlField html={detail.p1} />
          <HtmlField html={detail.ul1} />
          <HtmlField html={detail.header3} />
          <HtmlField html={detail.p2} />
          <HtmlField html={detail.ul2} />
          <HtmlField html={detail.img_container} />
        </main>
      );
    }else if(detail.header == "Diplomatic Trophies"){
      return (
        <main>
          <HtmlField html={detail.img1} />
          <HtmlField html={detail.p} />
          <HtmlField html={detail.ul1} />
          <HtmlField html={detail.header2} />
          <HtmlField html={detail.ul2} />
          <HtmlField html={detail.img_container} />
        </main>
      );
    }else{
      return (
        <main>
          <HtmlField html={detail.img1} />
          <HtmlField html={detail.p} />
          <HtmlField html={detail.ul1} />
          <HtmlField html={detail.header2} />
          <HtmlField html={detail.ul2} />
          <HtmlField html={detail.header3} />
          <HtmlField html={detail.ul3} />
          <HtmlField html={detail.header4} />
          <HtmlField html={detail.ul4} />
          <HtmlField html={detail.header5} />
          <HtmlField html={detail.ul5} />
          <HtmlField html={detail.img_container} />
        </main>
      );
    }
  }

  const buttons = category?.buttons ?? defaultButtons;

  // returns html to show buttons or the detail pages
  return (
    <main>
      <div className="card twostep_card">
        <ul>
          {buttons.map((label, index) => (
            <li key={index}>
              <button
                type="button"
                className="twoStepButton"
                onClick={() => {
                  if (categoryIndex === null) {
                    setCategoryIndex(index);
                  } else {
                    setDetailIndex(index);
                  }
                }}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}