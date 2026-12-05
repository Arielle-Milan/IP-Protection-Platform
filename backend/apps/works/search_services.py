import re
import math
from collections import Counter
from .models import DigitalWork

class SearchService:
    @staticmethod
    def preprocess_text(text):
        if not text:
            return ""
        text = text.lower()
        text = re.sub(r'[^\w\s]', '', text)
        return ' '.join(text.split())

    @staticmethod
    def keyword_search(query, works, top_k=10):
        if not works:
            return []
        documents = [SearchService.preprocess_text(f"{w.title} {w.description}") for w in works]
        all_docs = [SearchService.preprocess_text(query)] + documents

        stop_words = {
            'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am',
            'an', 'and', 'any', 'are', 'as', 'at', 'be', 'because', 'been',
            'before', 'being', 'below', 'between', 'both', 'but', 'by', 'can',
            'could', 'did', 'do', 'does', 'doing', 'down', 'during', 'each',
            'few', 'for', 'from', 'further', 'had', 'has', 'have', 'having',
            'he', 'her', 'here', 'hers', 'him', 'his', 'how', 'i', 'if', 'in',
            'into', 'is', 'it', 'its', 'itself', 'just', 'me', 'more', 'most',
            'my', 'myself', 'no', 'nor', 'not', 'now', 'of', 'off', 'on',
            'once', 'only', 'or', 'other', 'our', 'ours', 'out', 'over',
            'own', 'same', 'she', 'should', 'so', 'some', 'such', 'than',
            'that', 'the', 'their', 'theirs', 'them', 'then', 'there', 'these',
            'they', 'this', 'those', 'through', 'to', 'too', 'under', 'until',
            'up', 'very', 'was', 'we', 'were', 'what', 'when', 'where', 'which',
            'while', 'who', 'whom', 'why', 'will', 'with', 'would', 'you',
            'your', 'yours',
        }
        tokenized_docs = [
            [word for word in doc.split() if word not in stop_words]
            for doc in all_docs
        ]
        document_frequency = Counter(
            word for tokens in tokenized_docs for word in set(tokens)
        )
        vocabulary = set(document_frequency)
        if len(vocabulary) > 100:
            most_common = Counter(
                word for tokens in tokenized_docs for word in tokens
            ).most_common(100)
            vocabulary = {word for word, _ in most_common}

        idf = {
            word: math.log((1 + len(all_docs)) / (1 + document_frequency[word])) + 1
            for word in vocabulary
        }

        def weighted_vector(tokens):
            counts = Counter(word for word in tokens if word in vocabulary)
            vector = {word: count * idf[word] for word, count in counts.items()}
            norm = math.sqrt(sum(weight * weight for weight in vector.values()))
            if norm:
                vector = {word: weight / norm for word, weight in vector.items()}
            return vector

        query_vector = weighted_vector(tokenized_docs[0])
        document_vectors = [weighted_vector(tokens) for tokens in tokenized_docs[1:]]
        similarities = [
            sum(weight * vector.get(word, 0) for word, weight in query_vector.items())
            for vector in document_vectors
        ]
        results = []
        for work, score in zip(works, similarities):
            if score > 0:
                results.append({'work': work, 'similarity': round(score * 100, 2)})
        results.sort(key=lambda x: x['similarity'], reverse=True)
        return results[:top_k]

    @staticmethod
    def semantic_search(query, user=None):
        works = DigitalWork.objects.all()
        if user:
            works = works.exclude(owner=user)
        results = SearchService.keyword_search(query, list(works))
        return {
            'query': query,
            'total_results': len(results),
            'results': [{
                'id': str(r['work'].id),
                'title': r['work'].title,
                'similarity': r['similarity'],
                'owner': r['work'].owner.email,
            } for r in results]
        }