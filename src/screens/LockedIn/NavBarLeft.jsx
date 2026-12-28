import React, { useState, useEffect, useMemo } from 'react';
import { BsChevronDoubleRight, BsChevronDoubleLeft } from 'react-icons/bs';
import { useGraphData } from './GraphDataContext';
import './NavBarLeft.css';
import ProfileRow from './ProfileRow';
import ProfilePanel from './ProfilePanel';
import { stemmer } from 'stemmer';

const MAX_RESULTS = 25;

function getStems(text) {
    return text.toLowerCase().trim().split(/\s+/).filter(Boolean).map(stemmer);
}

function calculateRelevanceScore(nodeStems, searchStems) {
    let score = 0;
    const matchedStems = new Set();

    for (const searchStem of searchStems) {
        for (const nodeStem of nodeStems) {
            if (nodeStem.includes(searchStem) && !matchedStems.has(nodeStem)) {
                score += searchStem === nodeStem ? 2 : 1;
                matchedStems.add(nodeStem);
                break;
            }
        }
    }
    return score;
}

const NavBarLeft = ({ activeNode, clearActiveNode }) => {
    const { graphData } = useGraphData();
    const [isOpen, setOpen] = useState(false);
    const [resultCount, setResultCount] = useState(10);
    const [openNode, setOpenNode] = useState(null);
    const [search, setSearch] = useState('');
    const [submittedSearch, setSubmittedSearch] = useState('');

    useEffect(() => {
        setOpenNode(activeNode);
        if (activeNode) setOpen(true);
    }, [activeNode]);

    const filteredNodes = useMemo(() => {
        const nodes = graphData?.nodes || [];
        if (!submittedSearch.trim()) return nodes.slice(0, resultCount);
        const searchStems = getStems(submittedSearch);
        return nodes
            .map(node => ({
                node,
                score: calculateRelevanceScore(
                    getStems([node.name, node.company, node.position].filter(Boolean).join(' ')),
                    searchStems
                ),
            }))
            .filter(result => result.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, resultCount)
            .map(result => result.node);
    }, [graphData, resultCount, submittedSearch]);

    const closeProfile = () => {
        setOpenNode(null);
        clearActiveNode();
    };

    const closeNavbar = () => {
        closeProfile();
        setOpen(false);
    };

    const handleSearch = event => {
        event.preventDefault();
        setSubmittedSearch(search);
    };

    return (
        <div className="navbar-container">
            {!isOpen ? (
                <button type="button" className="popout-button" aria-label="Open profile search" aria-expanded="false" onClick={() => setOpen(true)}>
                    <BsChevronDoubleRight aria-hidden="true" />
                </button>
            ) : (
                <div className="open-navbar-left">
                    {openNode ? (
                        <ProfilePanel node={openNode} closeProfile={closeProfile} />
                    ) : (
                        <>
                            <div className="top-row">
                                <form className="search-bar" onSubmit={handleSearch}>
                                    <input
                                        type="search"
                                        aria-label="Search example profiles"
                                        value={search}
                                        onChange={event => setSearch(event.target.value)}
                                        placeholder="Search…"
                                        disabled={!graphData}
                                    />
                                    <button type="submit" className="search-button" aria-label="Search profiles" disabled={!graphData}>🔍</button>
                                </form>
                                <button type="button" className="popout-button" aria-label="Close profile search" aria-expanded="true" onClick={closeNavbar}>
                                    <BsChevronDoubleLeft aria-hidden="true" />
                                </button>
                            </div>
                            <div className="result-count">
                                <label className="result-text" htmlFor="resultCount">Results:</label>
                                <input
                                    className="counter"
                                    type="number"
                                    id="resultCount"
                                    value={resultCount}
                                    min="0"
                                    max={MAX_RESULTS}
                                    onChange={event => setResultCount(Math.max(0, Math.min(MAX_RESULTS, Math.floor(Number(event.target.value)) || 0)))}
                                />
                            </div>
                            <div className="search-content">
                                {filteredNodes.map(node => (
                                    <ProfileRow key={node.id} openProfile={() => setOpenNode(node)} name={node.name} company={node.company} position={node.position} />
                                ))}
                                {filteredNodes.length === 0 && <p role="status">{graphData ? 'No matching profiles.' : 'Loading profiles…'}</p>}
                            </div>
                        </>
                    )}
                </div>
            )}
        </div>
    );
};

export default NavBarLeft;
